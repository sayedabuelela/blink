"use client";

import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import React from "react";

interface FollowButtonProps {
    userId: string;
}

const FollowButton: React.FC<FollowButtonProps> = ({userId}) => {
    const queryClient = useQueryClient();


    const {data: followingList, isLoading} = useQuery({
        queryKey: ["following"],
        queryFn: async () => {
            const response = await fetch(`/api/following`);
            if (!response.ok) throw new Error("Failed to fetch following list");

            const data = await response.json();

            return new Set(data.data);
        },
    });


    const mutation = useMutation({
        mutationFn: async () => {
            const response = await fetch(`/api/users/${userId}/follow`, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("🚨 Follow API Error:", errorData);
                throw new Error(errorData.error || "Failed to toggle follow");
            }

            return response.json();
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ["following"]});
        },
        onError: (error) => {
            console.error("🚨 Follow toggle failed:", error);
        },
    });

    if (isLoading) {
        return <button className="px-3 py-1 rounded-full bg-gray-500 text-white">Loading...</button>;
    }

    const isFollowing = followingList?.has(userId);

    return (
        <button
            onClick={() => mutation.mutate()}
            className={`px-3 py-1 rounded-full text-sm font-medium ${
                isFollowing ? "bg-gray-600 text-gray-300" : "bg-blue-500 text-white"
            }`}
        >
            {mutation.isPending ? "Processing..." : isFollowing ? "Unfollow" : "Follow"}
        </button>
    );
};

export default FollowButton;
