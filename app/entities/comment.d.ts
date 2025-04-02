export interface Comment {
    id: string;
    content: string;
    user: {
        id: string;
        username: string;
        avatar: string;
    }
}
