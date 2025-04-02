import CreateBlink from "@/app/(blink-layout)/components/feeds/CreateBlink";
import Feed from "@/app/(blink-layout)/components/feeds/Feed";

const UserBlinks = ({params}: { params: { userId: string; } }) => {
    const userId = params.userId;
    return (
        <Feed userId={userId}/>
    );
};

export default UserBlinks;
