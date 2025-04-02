import Blink from "../entities/Blink";
import { getToken } from "@/app/utilities/auth/getToken";
export const fetchBlinks = async (userId?: string): Promise<Blink[]> => {
    const token = await getToken();
    const url = userId
        ? `${process.env.NEXT_PUBLIC_API_URL}/users/${userId}/posts`
        : `${process.env.NEXT_PUBLIC_API_URL}/posts`;

    let headers: Record<string, string> = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` };

    try {
        const response = await fetch(url, { headers });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Error fetching data:", errorText);
            return [];
        }

        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("Network error:", error);
        return [];
    }
};