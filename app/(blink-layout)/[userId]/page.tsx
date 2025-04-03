import CreateBlink from "@/app/(blink-layout)/components/feeds/CreateBlink";
import Feed from "@/app/(blink-layout)/components/feeds/Feed";

const UserBlinks = async ({ params }: { params: { userId: string; } }) => {
    const { userId } = await params;
    return (
        <Feed userId={userId} />
    );
};

export default UserBlinks;
