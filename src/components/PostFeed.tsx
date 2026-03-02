import { PostCard } from "./PostCard";
import type { PostWithAuthor } from "@/lib/types/database";

interface PostFeedProps {
    posts: PostWithAuthor[];
    userLikedPostIds: string[];
    currentUserId: string | null;
}

export function PostFeed({
    posts,
    userLikedPostIds,
    currentUserId,
}: PostFeedProps) {
    if (posts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-200 py-16 dark:border-zinc-800">
                <div className="text-5xl mb-4">📭</div>
                <h3 className="text-lg font-semibold text-zinc-600 dark:text-zinc-400">
                    No posts yet
                </h3>
                <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
                    Be the first to share something with the community!
                </p>
            </div>
        );
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {posts.map((post) => (
                <PostCard
                    key={post.id}
                    post={post}
                    userLikedPostIds={userLikedPostIds}
                    currentUserId={currentUserId}
                />
            ))}
        </div>
    );
}
