import {User} from "@/app/api/auth/login/users";

export default interface Blink {
    id: number;
    user: User;
    content: string;
    created_at: string;
    likes: number;
    comments: number;
    user_reaction: string | null;
    images?: string[];
}
