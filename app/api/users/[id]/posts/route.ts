import { getToken } from "@/app/utilities/auth/getToken";
import { NextRequest, NextResponse } from "next/server";
import Blink from "@/app/(blink-layout)/entities/Blink";

export async function GET(request: NextRequest, { params }: { params: { id: string } }): Promise<NextResponse> {
    try {
        const userId = await params.id;
        const token = await getToken();
        if (!token) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const apiUrl = `${process.env.API_URL}/users/${userId}/posts`;
        console.log('Fetching from:', apiUrl);

        const res = await fetch(apiUrl, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const errorText = await res.text();
            console.error('API Error:', {
                status: res.status,
                statusText: res.statusText,
                body: errorText
            });
            return NextResponse.json({ error: `Failed to get posts: ${res.status} ${res.statusText}` }, { status: res.status });
        }

        const posts: Blink[] = await res.json();
        return NextResponse.json(posts);
    } catch (error) {
        const message = error instanceof Error
            ? error.message
            : 'Failed to get posts';
        console.error('Catch error:', message);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }): Promise<NextResponse> {
    try {
        const userId = await params.id;
        const token = await getToken();
        if (!token) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body: { content: string } = await request.json();

        const res = await fetch(`${process.env.API_URL}/posts`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            const errorText = await res.text();
            console.error("Error response:", errorText);
            return NextResponse.json({ error: 'Failed to add new post' }, { status: 500 });
        }

        const post: Blink = await res.json();
        return NextResponse.json(post, { status: 201 });
    } catch (error) {
        const message = error instanceof Error
            ? error.message
            : 'Failed to add new post';
        console.error("Catch error:", message);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
