import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cookies } from "next/headers";

export async function middleware(req: NextRequest) {
    const cookieStore = await cookies();
    const token = cookieStore.get("token");

    const authPages = ["/login", "/register"];
    const isAuthPage = authPages.includes(req.nextUrl.pathname);

    if (isAuthPage && token) {
        return NextResponse.redirect(new URL("/", req.url));
    }

    if (!token && !isAuthPage && req.nextUrl.pathname !== "/login") {
        const callbackUrl = encodeURIComponent(req.nextUrl.pathname);
        return NextResponse.redirect(new URL(`/login?callbackUrl=${callbackUrl}`, req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/blinks/:path*",
        "/profile/:path*",
    ],
};