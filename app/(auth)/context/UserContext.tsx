"use client";
import {createContext, useContext} from "react";
import {User} from "@/app/api/auth/login/users";


export const UserContext = createContext<User | null>(null);

export function useUser() {
    return useContext(UserContext);
}
