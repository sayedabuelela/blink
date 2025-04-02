"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { log } from "console";
import { Angry, Heart, MessageCircle, ThumbsUp } from "lucide-react";
import { JSX, useEffect, useState } from "react";

const reactionIcons: Record<string, JSX.Element> = {
    like: <ThumbsUp size={18} className="text-blue-500" />,
    love: <Heart size={18} className="text-red-500" />,
    angry: <Angry size={18} className="text-orange-500" />,
};

const BlinkStats = ({ userId, blinkId, initialComments, initialLikes,
    user_reaction
}: {
    userId: string;
    blinkId: number;
    initialComments: number;
    initialLikes: number;
    user_reaction: string | null;
}) => {
    const queryClient = useQueryClient();
    const [loved, setLoved] = useState(user_reaction === "love");
    const [likes, setLikes] = useState(initialLikes);

    const mutation = useMutation({
        mutationFn: async (newLovedState: boolean) => {
            const method = newLovedState ? "PUT" : "DELETE";

            const response = await fetch(`/api/posts/${blinkId}/react`, {
                method,
                headers: { "Content-Type": "application/json" },
                credentials: 'include',
                body: newLovedState ? JSON.stringify({ type: "love" }) : undefined,
            });

            if (!response.ok) throw new Error("Failed to update reaction");
            return newLovedState;
        },
        onMutate: async (newLovedState) => {

            const blinksKey = userId ? ['blinks', userId] : ['blinks'];
            const previousBlinks = queryClient.getQueryData(blinksKey);

            queryClient.setQueryData(blinksKey, (old: any) => {
                return old?.map((blink: any) => {
                    if (blink.id === blinkId) {
                        return {
                            ...blink,
                            likes: newLovedState ? blink.likes + 1 : blink.likes - 1
                        };
                    }
                    return blink;
                });
            });

            setLoved((prev) => !prev);
            setLikes((prev) => (newLovedState ? prev + 1 : prev - 1));

            return { previousBlinks };
        },
        onError: (_, __, context) => {
            const blinksKey = userId ? ['blinks', userId] : ['blinks'];
            queryClient.setQueryData(blinksKey, context?.previousBlinks);
            setLoved(false);
            setLikes(initialLikes);
        },
        onSettled: async () => {
            await queryClient.invalidateQueries({ queryKey: ['blinks'], refetchType: "active" });
            if (userId) {
                await queryClient.invalidateQueries({ queryKey: ['blinks', userId], refetchType: "active" });
            }

        },
        onSuccess: async () => {
            await queryClient.refetchQueries({ queryKey: ['blinks'], exact: true });
            if (userId) {
                await queryClient.refetchQueries({ queryKey: ['blinks', userId], exact: true });
            }
        },
    });

    const toggleLove = () => {
        mutation.mutate(loved ? false : true);
    };

    return (
        <div className="mt-3 flex items-center space-x-6 text-gray-400">
            <button className="flex items-center space-x-1 hover:text-indigo-600">
                <MessageCircle size={18} />
                <span>{initialComments}</span>
            </button>

            <button
                onClick={toggleLove}
                disabled={mutation.isPending}
                className={`flex items-center space-x-1 
                    ${loved ? "text-red-600" : "text-gray-400"}
                    hover:text-red-600`}
            >
                <Heart size={18}
                    fill={loved ? "red" : "none"}
                />
                <span>{likes}</span>
            </button>

        </div>
    );
};

export default BlinkStats;
