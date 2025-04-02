import {NextRequest, NextResponse} from "next/server";
import getToken from "@/app/utilities/auth/getToken";
import Blink from "@/app/(blink-layout)/entities/Blink";

export async function GET(request: NextRequest, {params}: { params: { postId: string } }): Promise<NextResponse> {
    try {
        const token = await getToken();
        const postId = await params.postId;
        if (!token) {
            return NextResponse.json({error: "Unauthorized"}, {status: 401});
        }
        const res = await fetch(`${process.env.API_URL}/posts/${postId}/reactions`, {
            headers: {Authorization: `Bearer ${token}`},
        });

        if (!res.ok) {
            return NextResponse.json({error: 'Failed to get posts'}, {status: 500});
        }
        
        const reactions = await res.json();
        return NextResponse.json(reactions);
    } catch (error) {
        const message = error instanceof Error
            ? error.message
            : 'Failed to get posts';
        return NextResponse.json({error: message}, {status: 500});
    }
}
