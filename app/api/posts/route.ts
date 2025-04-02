import { getToken } from "@/app/utilities/auth/getToken";
import { NextRequest, NextResponse } from "next/server";
import Blink from "@/app/(blink-layout)/entities/Blink";

export async function GET(request: NextRequest): Promise<NextResponse> {
    try {
        const token = await getToken();
        if (!token) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        if (!process.env.API_URL) {
            throw new Error('API_URL is not defined in environment variables');
        }

        const url = `${process.env.API_URL}/posts`;
        const res = await fetch(url, {
            headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
            return NextResponse.json({ error: 'Failed to get posts' }, { status: 500 });
        }

        const posts: Blink[] = await res.json();
        return NextResponse.json(posts);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to get posts';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}


export async function POST(request: NextRequest): Promise<NextResponse> {
    try {
        const token = await getToken();
        if (!token) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        if (!process.env.API_URL) {
            throw new Error('API_URL is not defined in environment variables');
        }

        const body = await request.json();
        const url = `${process.env.API_URL}/posts`;
        const res = await fetch(url, {
            headers: { 
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify(body),
        });
        
        if (!res.ok) {
            const errorText = await res.text();
            console.error("Error response:", errorText);
            return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
        }

        const post: Blink = await res.json();
        return NextResponse.json(post);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to create post';
        console.error("Catch error:", message);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}