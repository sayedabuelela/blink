import {NextResponse} from "next/server";
import {cookies} from "next/headers";

export async function GET(req: Request) {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) {
        return NextResponse.json({error: "Unauthorized"}, {status: 401});
    }

    const res = await fetch(`${process.env.API_URL}/auth/me`, {
        headers: {Authorization: `Bearer ${token}`},
    });

    if (!res.ok) {
        return NextResponse.json({error: "Failed to fetch user"}, {status: 500});
    }

    const user = await res.json();
    return NextResponse.json(user);
}
