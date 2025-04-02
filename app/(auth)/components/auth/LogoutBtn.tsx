'use client';
import React from 'react';
import {LogOut} from "lucide-react";
import useAuth from "@/app/api/auth/hooks/useAuth";

const LogoutBtn = () => {
    const {logout} = useAuth();
    const handleLogout = async () => {
        console.log("Logging out...");
        await logout()
    }

    return (
        <button
            onClick={handleLogout}
            className="flex items-center space-x-3 text-gray-300 dark:text-gray-400 hover:bg-gray-700 dark:hover:bg-gray-800 rounded-lg p-3 w-full"
        >
            <LogOut size={24}/>
            <span className="hidden md:inline">Logout</span>
        </button>
    );
};

export default LogoutBtn;
