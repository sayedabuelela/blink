import { Search } from 'lucide-react'
import React from 'react'

const Header = () => {
    return (
        <header
                className="bg-gray-800 dark:bg-black border-b border-gray-700 dark:border-gray-800 col-span-full z-10">
                <div className="container mx-auto px-4 flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <h1 className="text-xl font-bold text-indigo-400 dark:text-indigo-300">⚡ Blink</h1>
                    </div>
                </div>
            </header>
    )
}

export default Header
