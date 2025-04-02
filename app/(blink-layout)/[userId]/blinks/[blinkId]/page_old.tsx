import {notFound} from "next/navigation";
import {BookmarkIcon, MessageCircle} from "lucide-react";
import Blink from "@/app/(blink-layout)/entities/Blink";
import {formatDate} from "@/app/utilities/helpers";


type Comment = {
    id: number;
    content: string;
    created_at: string;
    user: {
        id: number;
        full_name: string;
        username: string;
        avatar: string;
    };
};

const fetchBlink = async (userId: string, blinkId: string): Promise<Blink> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${userId}/posts/${blinkId}`);
    if (!response.ok) throw new Error("Blink not found");
    const {data: blinks, errors} = await response.json();
    return blinks
};

const fetchComments = async (blinkId: string): Promise<Comment[]> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${blinkId}/comments`);
    if (!response.ok) return [];
    return response.json();
};

export default async function BlinkDetailPage({params}: { params: { userId: string, blinkId: string } }) {
    const {userId, blinkId} = await params;
    const blink = await fetchBlink(userId, blinkId);
    
    if (!blink) return notFound();

    const comments = await fetchComments(blinkId);

    return (
        <div className="max-w-2xl mx-auto p-4 border-b border-gray-700">
            <div className="flex space-x-3">
                <img src={blink.user.avatar} alt={blink.user.full_name} className="w-12 h-12 rounded-full"/>
                <div className="flex-1">
                    <div className="flex items-center space-x-2">
                        <h3 className="font-medium text-gray-100 dark:text-gray-200">{blink.user.full_name}</h3>
                        <span className="text-gray-400 text-sm">@{blink.user.username}</span>
                    </div>
                    <p className="mt-2 text-gray-100 dark:text-gray-200 text-lg">{blink.content}</p>
                    <span className="text-gray-400 text-sm">{formatDate(blink.created_at)}</span>
                    <div className="mt-3 flex items-center space-x-6 text-gray-400 border-t border-gray-700 pt-3">
                        <button className="flex items-center space-x-1 hover:text-indigo-600">
                            <MessageCircle size={18}/>
                            <span>{blink.comments}</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:text-red-600">
                            <svg xmlns="http:
                                 fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                 strokeLinejoin="round">
                                <path
                                    d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                            </svg>
                            <span>{blink.likes}</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:text-indigo-600">
                            <BookmarkIcon size={18}/>
                        </button>
                    </div>
                </div>
            </div>

            {}
            <div className="mt-6">
                <h4 className="text-gray-200 text-lg font-semibold">Comments</h4>
                <div className="mt-3 space-y-4">
                    {comments.length > 0 ? (
                        comments.map((comment) => (
                            <div key={comment.id} className="flex space-x-3 border-b border-gray-700 pb-3">
                                <img src={comment.user.avatar} alt={comment.user.full_name}
                                     className="w-10 h-10 rounded-full"/>
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2">
                                        <h5 className="text-gray-100 font-medium">{comment.user.full_name}</h5>
                                        <span className="text-gray-400 text-sm">@{comment.user.username}</span>
                                    </div>
                                    <p className="text-gray-200 mt-1">{comment.content}</p>
                                    <span className="text-gray-400 text-xs">{formatDate(comment.created_at)}</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-400 text-sm">No comments yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
