import { notFound } from "next/navigation";
import { getProfile } from "@/actions/auth";
import { getUserPosts } from "@/actions/posts";
import { getUserLikes } from "@/actions/likes";
import { getUser } from "@/actions/auth";
import { PostCard } from "@/components/PostCard";
import { getInitials, formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import type { PostWithAuthor } from "@/lib/types/database";

interface ProfilePageProps {
    params: Promise<{ userId: string }>;
}

export async function generateMetadata({
    params,
}: ProfilePageProps): Promise<Metadata> {
    const { userId } = await params;
    const profile = await getProfile(userId);
    if (!profile)
        return { title: "User Not Found — NeighborHub" };
    return {
        title: `${profile.full_name || "User"} — NeighborHub`,
        description: profile.bio || `View ${profile.full_name}'s profile on NeighborHub.`,
    };
}

export default async function PublicProfilePage({ params }: ProfilePageProps) {
    const { userId } = await params;
    const [profile, posts, currentUser] = await Promise.all([
        getProfile(userId),
        getUserPosts(userId),
        getUser(),
    ]);

    if (!profile) notFound();

    const typedPosts = posts as PostWithAuthor[];

    let likedIds: string[] = [];
    if (currentUser) {
        likedIds = await getUserLikes(currentUser.id);
    }

    return (
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400 mb-6"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to feed
            </Link>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Profile Card */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                            <div className="flex flex-col items-center text-center">
                                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-2xl font-bold text-white shadow-xl shadow-violet-500/25">
                                    {getInitials(profile.full_name)}
                                </div>
                                <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                                    {profile.full_name || "Anonymous"}
                                </h2>
                                {profile.username && (
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                        @{profile.username}
                                    </p>
                                )}
                                {profile.bio && (
                                    <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                        {profile.bio}
                                    </p>
                                )}
                                <div className="mt-4 flex items-center gap-4 text-sm text-zinc-400 dark:text-zinc-500">
                                    <span>
                                        <strong className="text-zinc-700 dark:text-zinc-300">
                                            {posts.length}
                                        </strong>{" "}
                                        posts
                                    </span>
                                    <span>
                                        Joined{" "}
                                        <strong className="text-zinc-700 dark:text-zinc-300">
                                            {formatDate(profile.created_at)}
                                        </strong>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* User Posts */}
                <div className="lg:col-span-2">
                    <h2 className="mb-6 text-xl font-bold text-zinc-900 dark:text-zinc-50">
                        {profile.full_name ? `${profile.full_name}'s Posts` : "Posts"}
                    </h2>
                    {typedPosts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-200 py-16 dark:border-zinc-800">
                            <div className="text-5xl mb-4">📝</div>
                            <h3 className="text-lg font-semibold text-zinc-600 dark:text-zinc-400">
                                No posts yet
                            </h3>
                            <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
                                This user hasn&apos;t shared anything yet.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2">
                            {typedPosts.map((post) => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    userLikedPostIds={likedIds}
                                    currentUserId={currentUser?.id || null}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
