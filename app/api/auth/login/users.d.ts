export interface User {
    id: string,
    username: string,
    email: string,
    avatar?: string,
    full_name: string,
    cover_photo?: string,
    bio?: string,
    following_count?: number,
    followers_count?: number,
}
