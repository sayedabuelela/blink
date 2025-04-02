import {NextRequest, NextResponse} from "next/server";
import getToken from "@/app/utilities/auth/getToken"; 

export async function GET(req: NextRequest) {
    try {
        const token = await getToken(); 
        if (!token) return NextResponse.json({error: "Unauthorized"}, {status: 401});

        const url = `${process.env.NEXT_PUBLIC_API_URL}/users/me/followers`; 

        const res = await fetch(url, {
            method: "GET",
            headers: {Authorization: `Bearer ${token}`}, 
        });

        if (!res.ok) throw new Error("Failed to fetch followers");

        const {data} = await res.json();
        return NextResponse.json({data}, {status: res.status});

    } catch (error) {
        console.error("Error fetching followers:", error);
        return NextResponse.json({error: "Something went wrong!"}, {status: 500});
    }
}
