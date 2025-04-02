"use client";
import {ReactNode} from "react";
import {User} from "@/app/api/auth/login/users";
import { UserContext } from "../context/UserContext";

export default function UserProviderClient({
                                               user,
                                               children,
                                           }: {
    user: User;
    children: ReactNode;
}) {
    return (
        <UserContext.Provider value={user}>
            {children}
        </UserContext.Provider>
    );
}
