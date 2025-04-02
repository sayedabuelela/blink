import { NextRequest, NextResponse } from "next/server";
import { getToken } from "@/app/utilities/auth/getToken";

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
    const token = await getToken();


    if (!token) return NextResponse.json({ error: "Unauthorized: No token" }, { status: 401 });

    try {
        const url = `${process.env.NEXT_PUBLIC_API_URL}/users/${params.id}/follow`;


        const response = await fetch(url, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            const errorData = await response.json();

            return NextResponse.json({ error: errorData.error || "Failed to follow/unfollow" }, { status: response.status });
        }

        return NextResponse.json({ message: "Follow status updated successfully" }, { status: 200 });
    } catch (error) {
        console.error("Follow request error:", error);
        return NextResponse.json({ error: "Something went wrong!" }, { status: 500 });
    }
}
