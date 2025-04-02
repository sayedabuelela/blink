'use client';
import React, { useState } from 'react'
import { useUser } from "@/app/(auth)/context/UserContext";
import { User } from "@/app/api/auth/login/users";
import newBlinkSchema from "@/app/(blink-layout)/components/feeds/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const CreateBlink = () => {
    const user: User | null = useUser();
    const [content, setContent] = useState('');
    const [error, setError] = useState<string | undefined>("");

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async (newPost: { content: string }) => {
            const res = await fetch(`/api/posts`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                },
                credentials: 'include',
                body: JSON.stringify(newPost),
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Error creating post");
            }
            return res.json();
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["blinks"] });
            setContent("");
            setError(undefined);
        },
        onError: (error) => {
            setError(error.message);
            console.error("Failed to submit post:", error);
        }
    })

    const handlePostSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const validation = newBlinkSchema.safeParse({ content });
        if (!validation.success) {
            setError(validation.error.flatten().fieldErrors?.content?.[0]);
            return;
        }
        try {
            await mutation.mutateAsync({ content });
        } catch (err) {
            console.error("Failed to submit post:", err);
        }
    };

    return (
        <div
            className="bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-800 rounded-xl p-4 mb-4">
            <form onSubmit={handlePostSubmit}>
                <div className="flex space-x-4">
                    <img src={user?.avatar} alt="Profile" className="w-12 h-12 rounded-full" />
                    <div className="flex-1">
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Share a moment in a flash..."
                            className="w-full border-none focus:ring-0 text-gray-100 dark:text-gray-200 bg-transparent resize-none"
                            rows={3}
                        ></textarea>
                        <div className="flex justify-between items-center mt-2">
                            <div className="flex space-x-2 text-indigo-400">
                                { }
                            </div>
                            <button
                                type="submit"
                                className="bg-indigo-700 hover:bg-indigo-800 text-white font-medium px-4 py-2 rounded-full"
                            >
                                Blink
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default CreateBlink;
