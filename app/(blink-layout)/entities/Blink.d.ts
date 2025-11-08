import {User} from "@/app/api/auth/login/users";
export interface BlinkImage {
    original: string;
    thumbnail: string;
    medium: string;
    large: string;
}
export default interface Blink {
    id: number;
    user: User;
    content: string;
    created_at: string;
    likes: number;
    comments: number;
    user_reaction: string | null;
    images?: BlinkImage[];
}
