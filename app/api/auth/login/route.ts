import { LoginBodyType } from "@/app/api/auth/login/schema";
import { User } from "@/app/api/auth/login/users";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
    try {
        const cookieStore = await cookies();
        const body: LoginBodyType = await req.json();

        const response = await fetch(`${process.env.API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        const { data, errors } = await response.json();
        console.log("data", data);
        console.log("errors", errors);
        if (!response.ok) {
            return NextResponse.json({ errors }, { status: 401 });
        }
        const { token, user } = data as { token: string, user: User };
        if (token) {
            cookieStore.set("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                path: "/",
            });
        }

        return NextResponse.json({ data: user });
    } catch (error) {
        console.error("error", error);
        return NextResponse.json({ error: "Invalid input data" }, { status: 400 });
    }
};
