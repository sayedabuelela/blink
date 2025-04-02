import { NextRequest, NextResponse } from "next/server";
import { getToken } from "@/app/utilities/auth/getToken";

export async function GET(req: NextRequest) {
    const token = await getToken();
    if (!token) return NextResponse.json({error: "Unauthorized: No token"}, {status: 401});

    try {
        const url = `${process.env.NEXT_PUBLIC_API_URL}/users/me/following`;

        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            return NextResponse.json({error: errorData.error || "Failed to fetch following list"}, {status: response.status});
        }

        const data = await response.json();
        
        return NextResponse.json({data: data.data});
    } catch (error) {
        console.error("Follow list fetch error:", error);
        return NextResponse.json({error: "Something went wrong!"}, {status: 500});
    }
}
