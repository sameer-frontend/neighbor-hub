import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost } from "@/actions/posts";
import { getComments } from "@/actions/comments";
import { getUserLikes } from "@/actions/likes";
import { getUser, getProfile } from "@/actions/auth";
import { CommentSection } from "@/components/CommentSection";
import { LikeButton } from "@/components/LikeButton";
import { DeletePostButton } from "@/components/DeletePostButton";
import {
    formatDate,
    formatEventDate,
    getCategoryConfig,
    getInitials,
} from "@/lib/utils";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import type { Metadata } from "next";
import type { CommentWithAuthor, PostWithAuthor } from "@/lib/types/database";

interface PostPageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({
    params,
}: PostPageProps): Promise<Metadata> {
    const { id } = await params;
    const post = await getPost(id);
    if (!post) return { title: "Post Not Found — NeighborHub" };
    return {
        title: `${post.title} — NeighborHub`,
        description: post.content.substring(0, 160),
    };
}

export default async function PostPage({ params }: PostPageProps) {
    const { id } = await params;
    const [post, comments, user] = await Promise.all([
        getPost(id),
        getComments(id),
        getUser(),
    ]);

    if (!post) notFound();

    const typedPost = post as PostWithAuthor;
    const typedComments = comments as CommentWithAuthor[];

    let isLiked = false;
    let userProfile = null;
    if (user) {
        const [likedIds, profile] = await Promise.all([
            getUserLikes(user.id),
            getProfile(user.id),
        ]);
        isLiked = likedIds.includes(id);
        userProfile = profile;
    }

    const categoryConfig = getCategoryConfig(typedPost.category);
    const isAuthor = user?.id === typedPost.author_id;

    return (
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400 mb-6"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to feed
            </Link>

            <article className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                {/* Header */}
                <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Link
                            href={`/profile/${typedPost.author_id}`}
                            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-transform hover:scale-110"
                        >
                            {getInitials(typedPost.profiles?.full_name)}
                        </Link>
                        <div>
                            <Link
                                href={`/profile/${typedPost.author_id}`}
                                className="font-semibold text-zinc-900 hover:text-violet-600 transition-colors dark:text-zinc-100 dark:hover:text-violet-400"
                            >
                                {typedPost.profiles?.full_name ||
                                    typedPost.profiles?.username ||
                                    "Anonymous"}
                            </Link>
                            <p className="text-sm text-zinc-400 dark:text-zinc-500">
                                {formatDate(typedPost.created_at)}
                            </p>
                        </div>
                    </div>
                    <span
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${categoryConfig.bgColor} ${categoryConfig.color}`}
                    >
                        <span>{categoryConfig.emoji}</span>
                        {categoryConfig.label}
                    </span>
                </div>

                {/* Title */}
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
                    {typedPost.title}
                </h1>

                {/* Event details */}
                {(typedPost.event_date || typedPost.location) && (
                    <div className="mb-6 flex flex-wrap gap-3">
                        {typedPost.event_date && (
                            <div className="inline-flex items-center gap-2 rounded-xl bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700 dark:bg-violet-950/50 dark:text-violet-400">
                                <Calendar className="h-4 w-4" />
                                {formatEventDate(typedPost.event_date)}
                            </div>
                        )}
                        {typedPost.location && (
                            <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                                <MapPin className="h-4 w-4" />
                                {typedPost.location}
                            </div>
                        )}
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-zinc dark:prose-invert max-w-none mb-6">
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-wrap">
                        {typedPost.content}
                    </p>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <LikeButton
                        postId={typedPost.id}
                        initialLiked={isLiked}
                        initialCount={typedPost.likes_count}
                        isAuthenticated={!!user}
                    />
                    {isAuthor && <DeletePostButton postId={typedPost.id} />}
                </div>
            </article>

            {/* Comments */}
            <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <CommentSection
                    postId={id}
                    comments={typedComments}
                    currentUserId={user?.id || null}
                    currentUserName={userProfile?.full_name || userProfile?.username || null}
                />
            </div>
        </div>
    );
}
