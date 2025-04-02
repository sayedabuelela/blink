import React from 'react'
import FeedList from "@/app/(blink-layout)/components/feeds/FeedList";
import { fetchBlinks } from "@/app/(blink-layout)/utilities/helpers";
import Blink from '../../entities/Blink';

interface FeedProps {
    userId?: string;
}

const Feed = async ({ userId }: FeedProps) => {
    const blinks: Error | Blink[] = await fetchBlinks(userId);

    return (
        <div className="space-y-4">
            <FeedList initialData={blinks} userId={userId} />
        </div>
    )
}

export default Feed;
