import { RegisterBodyType } from "@/app/api/auth/register/schema";
import { User } from "@/app/api/auth/login/users";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";


export const POST = async (req: NextRequest) => {
    try {

        const cookieStore = await cookies();
        const body: RegisterBodyType = await req.json();
        console.log("body", body);
        const response = await fetch(`${process.env.API_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        })

        const { data, errors } = await response.json();
        if (!response.ok) {

            return NextResponse.json({ errors: errors }, { status: 400 });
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

        return NextResponse.json({ error: "Invalid input data" }, { status: 400 });
    }
};

