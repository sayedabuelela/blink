import React from "react";
import {User} from "@/app/api/auth/login/users";
import { getToken } from "@/app/utilities/auth/getToken";
import FollowButton from "@/app/(blink-layout)/components/FollowBtn";
import {redirect} from "next/navigation";

const fetchUsers = async (): Promise<User[]> => {
    const token = await getToken();

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`, {
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        const errorText = await response.text();
        // console.error("Fetch users error:", errorText);

        if (errorText.includes("Invalid token")) {
            redirect(`/login`);
        }

        throw new Error(errorText);
    }

    const {data: users} = await response.json();
    return users;
};

const RightSide = async () => {
    const users = await fetchUsers();

    return (
        <aside
            className="hidden lg:block w-80 pt-6 px-4 bg-gray-800 dark:bg-black border-l border-gray-700 dark:border-gray-800">
            {users.length === 0 && (
                <h2 className="font-bold text-lg mb-4 text-gray-100 dark:text-gray-200">No users to follow</h2>
            )}
            {users.length > 0 && (
                <div className="space-y-6">
                    <div className="bg-gray-700 dark:bg-gray-800 rounded-xl p-4">
                        <h2 className="font-bold text-lg mb-4 text-gray-100 dark:text-gray-200">Who to Follow</h2>
                        <div className="space-y-4">
                            {users.map((person, idx) => {
                                return (
                                    <div key={idx} className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <img src={person.avatar} alt={person.full_name}
                                                 className="w-10 h-10 rounded-full"/>
                                            <div>
                                                <p className="font-medium text-gray-100 dark:text-gray-200">{person.full_name}</p>
                                                <p className="text-sm text-gray-400">@{person.username}</p>
                                            </div>
                                        </div>
                                        <FollowButton userId={person.id}/>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </aside>
    )
};

export default RightSide;
