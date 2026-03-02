export type Category = "event" | "announcement" | "help-request" | "discussion";

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    username: string | null;
                    full_name: string | null;
                    avatar_url: string | null;
                    bio: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id: string;
                    username?: string | null;
                    full_name?: string | null;
                    avatar_url?: string | null;
                    bio?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    username?: string | null;
                    full_name?: string | null;
                    avatar_url?: string | null;
                    bio?: string | null;
                    updated_at?: string;
                };
            };
            posts: {
                Row: {
                    id: string;
                    author_id: string;
                    title: string;
                    content: string;
                    category: Category;
                    event_date: string | null;
                    location: string | null;
                    image_url: string | null;
                    likes_count: number;
                    comments_count: number;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    author_id: string;
                    title: string;
                    content: string;
                    category: Category;
                    event_date?: string | null;
                    location?: string | null;
                    image_url?: string | null;
                    likes_count?: number;
                    comments_count?: number;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    title?: string;
                    content?: string;
                    category?: Category;
                    event_date?: string | null;
                    location?: string | null;
                    image_url?: string | null;
                    likes_count?: number;
                    comments_count?: number;
                    updated_at?: string;
                };
            };
            comments: {
                Row: {
                    id: string;
                    post_id: string;
                    author_id: string;
                    content: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    post_id: string;
                    author_id: string;
                    content: string;
                    created_at?: string;
                };
                Update: {
                    content?: string;
                };
            };
            likes: {
                Row: {
                    id: string;
                    post_id: string;
                    user_id: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    post_id: string;
                    user_id: string;
                    created_at?: string;
                };
                Update: Record<string, never>;
            };
        };
        Views: Record<string, never>;
        Functions: Record<string, never>;
        Enums: Record<string, never>;
    };
}

// Helper types
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Post = Database["public"]["Tables"]["posts"]["Row"];
export type Comment = Database["public"]["Tables"]["comments"]["Row"];
export type Like = Database["public"]["Tables"]["likes"]["Row"];

export type PostWithAuthor = Post & {
    profiles: Profile;
};

export type CommentWithAuthor = Comment & {
    profiles: Profile;
};
