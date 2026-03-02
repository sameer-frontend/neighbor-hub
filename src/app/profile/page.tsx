import { redirect } from "next/navigation";
import { getUser, getProfile } from "@/actions/auth";
import { getUserPosts } from "@/actions/posts";
import { ProfileForm } from "@/components/ProfileForm";
import { PostCard } from "@/components/PostCard";
import { getUserLikes } from "@/actions/likes";
import { getInitials } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import type { PostWithAuthor } from "@/lib/types/database";

export const metadata: Metadata = {
    title: "Profile — NeighborHub",
    description: "Manage your NeighborHub profile and view your posts.",
};

export default async function ProfilePage() {
    const user = await getUser();

    if (!user) {
        redirect("/login");
    }

    const [profile, posts, likedIds] = await Promise.all([
        getProfile(user.id),
        getUserPosts(user.id),
        getUserLikes(user.id),
    ]);

    if (!profile) {
        redirect("/login");
    }

    const typedPosts = posts as PostWithAuthor[];

    return (
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-3">
                {/* Profile Card */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        {/* Avatar Card */}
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

                        {/* Edit Profile */}
                        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                            <h3 className="mb-4 text-lg font-bold text-zinc-900 dark:text-zinc-50">
                                Edit Profile
                            </h3>
                            <ProfileForm profile={profile} />
                        </div>
                    </div>
                </div>

                {/* User Posts */}
                <div className="lg:col-span-2">
                    <h2 className="mb-6 text-xl font-bold text-zinc-900 dark:text-zinc-50">
                        Your Posts
                    </h2>
                    {typedPosts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-200 py-16 dark:border-zinc-800">
                            <div className="text-5xl mb-4">✍️</div>
                            <h3 className="text-lg font-semibold text-zinc-600 dark:text-zinc-400">
                                No posts yet
                            </h3>
                            <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
                                Start sharing with your community!
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2">
                            {typedPosts.map((post) => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    userLikedPostIds={likedIds}
                                    currentUserId={user.id}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
