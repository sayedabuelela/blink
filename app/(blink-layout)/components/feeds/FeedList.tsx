'use client';
import React, { useEffect, useMemo } from 'react';
import Blink from "@/app/(blink-layout)/entities/Blink";
import BlinkItem from "@/app/(blink-layout)/components/feeds/BlinkItem";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchBlinks } from "@/app/(blink-layout)/utilities/helpers";

const FeedList = ({ initialData, userId }: { initialData: Blink[], userId?: string }) => {
    const queryClient = useQueryClient();
    const queryKey = useMemo(() => userId ? ['blinks', userId] : ['blinks'], [userId]);

    const { data, error, isLoading } = useQuery<Blink[], Error>({
        queryKey,
        queryFn: async (): Promise<Blink[]> => {
            const url = userId
                ? `/api/users/${userId}/posts`
                : `/api/posts`;
            const headers: Record<string, string> = {
                'Content-Type': 'application/json',
            };

            try {
                const response = await fetch(url, { headers });

                if (!response.ok) {
                    const errorText = await response.text();
                    console.error("Error fetching data:", errorText);
                    return [];
                }

                const data = await response.json();
                return data.data;
            } catch (error) {
                console.error("Network error:", error);
                return [];
            }
        },
        initialData,
    });

    useEffect(() => {
        const eventSource = new EventSource(`${process.env.NEXT_PUBLIC_API_URL}/posts/updates`);

        const handleInvalidate = async () => {
            await queryClient.invalidateQueries({ queryKey });
        };

        eventSource.addEventListener('create', handleInvalidate);
        eventSource.addEventListener('update', handleInvalidate);
        eventSource.addEventListener('delete', handleInvalidate);

        eventSource.onerror = (error) => {
            console.error('SSE error:', error);
        };

        return () => {
            eventSource.close();
        };
    }, [queryClient, queryKey]);

    if (isLoading) return <div>Loading posts...</div>;
    if (error) return <div>Error loading posts.</div>;

    return (
        <>
            {data.map((blink: Blink) => (
                <BlinkItem blink={blink} key={blink.id} />
            ))}
        </>
    );
};

export default FeedList;

