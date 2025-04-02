"use client";

import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {useState} from "react";
import {useUser} from "@/app/(auth)/context/UserContext";
import {Comment} from "@/app/entities/comment";

const fetchComments = async (userId: string, blinkId: number) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${userId}/posts/${blinkId}/comments`);
    if (!response.ok) throw new Error("Failed to load comments");
    const {data} = await response.json();
    return data;
};

const postComment = async ({loggedUserId, blinkId, content}: {
    loggedUserId: string;
    blinkId: number;
    content: string
}) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${loggedUserId}/posts/${blinkId}/comments`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({content}),
    });

    if (!response.ok) throw new Error("Failed to post comment");
    return response.json();
};

const CommentsSection = ({userId, blinkId}: { userId: string; blinkId: number }) => {
    const user = useUser();
    const queryClient = useQueryClient();
    const [commentText, setCommentText] = useState("");

    const {data: comments, isLoading, error} = useQuery({
        queryKey: ["blinkComments", userId, blinkId],
        queryFn: () => fetchComments(userId, blinkId),
    });

    const mutation = useMutation({
        mutationFn: postComment,
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ["blinkComments", userId, blinkId]});
            await queryClient.invalidateQueries({queryKey: ["blink", userId, blinkId]});
        },
    });

    const handleAddComment = () => {
        if (commentText.trim() === "") return;
        mutation.mutate({loggedUserId: user!.id, blinkId, content: commentText})
        setCommentText("");
    };

    return (
        <div className="mt-6">
            <h3 className="text-gray-200 text-lg font-semibold">Comments</h3>

            <div className="mt-4 flex space-x-3">
                <input
                    type="text"
                    className="flex-1 bg-gray-700 text-white p-2 rounded-lg"
                    placeholder="Write a comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                />
                <button
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg"
                    onClick={handleAddComment}
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? "Posting..." : "Post"}
                </button>
            </div>

            {isLoading ? (
                <p className="text-gray-400 mt-3">Loading comments...</p>
            ) : error ? (
                <p className="text-red-400 mt-3">Error loading comments</p>
            ) : (
                <ul className="mt-4 space-y-3">
                    {comments?.map((comment: Comment) => (
                        <li key={comment.id} className="bg-gray-700 p-3 rounded-lg">
                            <div className="flex items-center space-x-3">
                                <img src={comment.user.avatar} alt={comment.user.username}
                                     className="w-8 h-8 rounded-full"/>
                                <div>
                                    <p className="text-gray-200 font-medium">{comment.user.username}</p>
                                    <p className="text-gray-400 text-sm">{comment.content}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default CommentsSection;
