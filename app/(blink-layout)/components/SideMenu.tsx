import {Bell, BookmarkIcon, Home, MessageCircle, Search, Settings, User} from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import LogoutBtn from "@/app/(auth)/components/auth/LogoutBtn";

const SideMenu = () => {
    return (
        <aside
            className="w-20 md:w-64 pt-4 border-r border-gray-700 dark:border-gray-800 bg-gray-800 dark:bg-black">
            <nav className="flex flex-col items-center md:items-start px-4 space-y-6">
                <Link href="/"
                      className="flex items-center space-x-3 text-gray-100 dark:text-gray-200 hover:bg-gray-700 dark:hover:bg-gray-800 rounded-lg p-3 w-full">
                    <Home size={24}/>
                    <span className="hidden md:inline font-medium">Home</span>
                </Link>

                <LogoutBtn/>
                <Link href="/"
                    className="text-center mt-6 bg-indigo-700 hover:bg-indigo-800 text-white font-medium py-3 px-4 rounded-full w-full">
                    <span className="hidden md:inline ">New Blink</span>
                    <span className="md:hidden">+</span>
                </Link>
            </nav>
        </aside>
    )
}

export default SideMenu
