import { formatDate } from "@/app/utilities/helpers";
import Link from "next/link";
import CommentsSection from "@/app/(blink-layout)/[userId]/blinks/[blinkId]/components/CommentsSection";
import BlinkStats from "@/app/(blink-layout)/components/feeds/BlinkStats";
import Blink from "@/app/(blink-layout)/entities/Blink";
import { getToken } from "@/app/utilities/auth/getToken";

const fetchBlinkDetails = async (userId: string, blinkId: string): Promise<Blink> => {
    const token = await getToken();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${userId}/posts/${blinkId}`, {
        credentials: 'include',
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const errorData = await response.text();
        console.error("Error fetching blink:", errorData);
        throw new Error(errorData);
    }

    const { data: blinks } = await response.json();
    console.log("blinks", blinks);
    return blinks;
};

const BlinkDetails = async ({ params }: { params: { userId: string; blinkId: string } }) => {
    const { userId, blinkId } = await params;
    const blink = await fetchBlinkDetails(userId, blinkId);

    return (
        <div className="p-4 border-b border-gray-700">
            <div className="flex space-x-3">
                <Link href={`/${blink.user.id}`} className="shrink-0">
                    <img
                        src={blink.user.avatar}
                        alt={blink.user.full_name}
                        className="w-10 h-10 rounded-full hover:opacity-80"
                    />
                </Link>

                <div className="flex-1">
                    <div className="flex items-center space-x-1">
                        <Link href={`/${blink.user.id}`}
                            className="font-medium text-gray-100 dark:text-gray-200 hover:underline">
                            {blink.user.full_name}
                        </Link>

                        <Link href={`/${blink.user.id}`} className="text-gray-400 text-sm hover:underline">
                            @{blink.user.username}
                        </Link>

                        <span className="text-gray-400 text-sm">• {formatDate(blink.created_at)}</span>
                    </div>

                    <p className="mt-2 text-gray-100 dark:text-gray-200">{blink.content}</p>

                    <BlinkStats
                        userId={blink.user.id}
                        blinkId={blink.id}
                        initialComments={blink.comments}
                        initialLikes={blink.likes}
                        user_reaction={blink.user_reaction}
                    />
                </div>
            </div>

            <CommentsSection userId={blink.user.id} blinkId={blink.id} />
        </div>
    );
};

export default BlinkDetails;
