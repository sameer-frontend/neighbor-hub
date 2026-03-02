"use client";

import Link from "next/link";
import { Heart, MessageCircle, MapPin, Calendar } from "lucide-react";
import { formatDate, formatEventDate, getCategoryConfig, getInitials } from "@/lib/utils";
import type { PostWithAuthor } from "@/lib/types/database";
import { LikeButton } from "./LikeButton";

interface PostCardProps {
    post: PostWithAuthor;
    userLikedPostIds?: string[];
    currentUserId?: string | null;
}

export function PostCard({ post, userLikedPostIds = [], currentUserId }: PostCardProps) {
    const categoryConfig = getCategoryConfig(post.category);
    const isLiked = userLikedPostIds.includes(post.id);

    return (
        <article className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white transition-all duration-300 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/50 hover:-translate-y-0.5 dark:border-zinc-800/80 dark:bg-zinc-900 dark:hover:border-zinc-700 dark:hover:shadow-zinc-900/50">
            <div className="p-5 sm:p-6">
                {/* Header */}
                <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <Link
                            href={`/profile/${post.author_id}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition-transform hover:scale-110"
                        >
                            {getInitials(post.profiles?.full_name)}
                        </Link>
                        <div>
                            <Link
                                href={`/profile/${post.author_id}`}
                                className="text-sm font-semibold text-zinc-900 hover:text-violet-600 transition-colors dark:text-zinc-100 dark:hover:text-violet-400"
                            >
                                {post.profiles?.full_name || post.profiles?.username || "Anonymous"}
                            </Link>
                            <p className="text-xs text-zinc-400 dark:text-zinc-500">
                                {formatDate(post.created_at)}
                            </p>
                        </div>
                    </div>
                    <span
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${categoryConfig.bgColor} ${categoryConfig.color}`}
                    >
                        <span>{categoryConfig.emoji}</span>
                        {categoryConfig.label}
                    </span>
                </div>

                {/* Content */}
                <Link href={`/posts/${post.id}`} className="block">
                    <h2 className="mb-2 text-lg font-bold text-zinc-900 transition-colors group-hover:text-violet-700 dark:text-zinc-50 dark:group-hover:text-violet-400">
                        {post.title}
                    </h2>
                    <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {post.content}
                    </p>
                </Link>

                {/* Event details */}
                {(post.event_date || post.location) && (
                    <div className="mt-4 flex flex-wrap gap-3">
                        {post.event_date && (
                            <div className="inline-flex items-center gap-1.5 rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700 dark:bg-violet-950/50 dark:text-violet-400">
                                <Calendar className="h-3.5 w-3.5" />
                                {formatEventDate(post.event_date)}
                            </div>
                        )}
                        {post.location && (
                            <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                                <MapPin className="h-3.5 w-3.5" />
                                {post.location}
                            </div>
                        )}
                    </div>
                )}

                {/* Actions */}
                <div className="mt-4 flex items-center gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <LikeButton
                        postId={post.id}
                        initialLiked={isLiked}
                        initialCount={post.likes_count}
                        isAuthenticated={!!currentUserId}
                    />
                    <Link
                        href={`/posts/${post.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-zinc-500 transition-all hover:bg-sky-50 hover:text-sky-600 dark:text-zinc-400 dark:hover:bg-sky-950/50 dark:hover:text-sky-400"
                    >
                        <MessageCircle className="h-4 w-4" />
                        <span className="text-xs font-medium">{post.comments_count}</span>
                    </Link>
                </div>
            </div>
        </article>
    );
}
