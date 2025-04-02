import { NextRequest, NextResponse } from "next/server";
import { getToken } from "@/app/utilities/auth/getToken";

export async function PUT(request: NextRequest, { params }: { params: { postId: string } }): Promise<NextResponse> {
    try {
        const token = await getToken();
        const postId = params.postId;
        console.log("token", token);
        if (!token) {
            return NextResponse.json({error: "Unauthorized"}, {status: 401});
        }

        const body: { type: string } = await request.json();
        console.log(params)
        console.log('PUT body', body)
        const res = await fetch(`${process.env.API_URL}/posts/${postId}/react`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            const errorText = await res.text();
            console.error("Error response:", errorText);
            return NextResponse.json({error: 'Failed to update post reaction'}, {status: 500});
        }

        return NextResponse.json({message: "Follow status updated successfully"}, {status: 200});
    } catch (error) {
        const message = error instanceof Error
            ? error.message
            : 'Failed to update post reaction';
        console.error("Catch error:", message);
        return NextResponse.json({error: message}, {status: 500});
    }
}


export async function DELETE(request: NextRequest, {params}: { params: { postId: string } }): Promise<NextResponse> {
    try {
        const token = await getToken();
        const postId = params.postId;
        if (!token) {
            return NextResponse.json({error: "Unauthorized"}, {status: 401});
        }

        const res = await fetch(`${process.env.API_URL}/posts/${postId}/react`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            const errorText = await res.text();
            console.error("Error response:", errorText);
            return NextResponse.json({error: 'Failed to delete post reaction'}, {status: 500});
        }

        return NextResponse.json({message: "Reaction deleted successfully"}, {status: 200});
    } catch (error) {
        const message = error instanceof Error
            ? error.message
            : 'Failed to update post reaction';
        console.error("Catch error:", message);
        return NextResponse.json({error: message}, {status: 500});
    }
}
