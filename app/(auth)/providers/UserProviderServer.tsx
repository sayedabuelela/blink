import {ReactNode} from "react";
import UserProviderClient from "./UserProviderClient";
import {cookies} from "next/headers";

export async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) return null;
    const res = await fetch(`${process.env.API_URL}/auth/me`, {
        headers: {Authorization: `Bearer ${token}`},
        cache: "no-store",
    });
    if (!res.ok) return null;
    const {data} = await res.json();
    return data
}

export default async function UserProviderServer({
                                                     children,
                                                 }: {
    children: ReactNode;
}) {
    const user = await getUser();
    return <UserProviderClient user={user}>{children}</UserProviderClient>;
}
