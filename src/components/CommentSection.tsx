"use client";

import { useState, useTransition, useRef, useCallback } from "react";
import Link from "next/link";
import { addComment, deleteComment } from "@/actions/comments";
import { formatDate, getInitials } from "@/lib/utils";
import { Send, Trash2, Loader2 } from "lucide-react";
import { useRealtime } from "@/hooks/useRealtime";
import { createClient } from "@/lib/supabase/client";
import type { CommentWithAuthor, Comment } from "@/lib/types/database";

interface CommentSectionProps {
    postId: string;
    comments: CommentWithAuthor[];
    currentUserId?: string | null;
    currentUserName?: string | null;
}

export function CommentSection({
    postId,
    comments: initialComments,
    currentUserId,
    currentUserName,
}: CommentSectionProps) {
    const [comments, setComments] = useState(initialComments);
    const [isSubmitting, startSubmitTransition] = useTransition();
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const localActionRef = useRef(false);

    // Fetch profile for a realtime comment and add it to state
    const fetchAndAddComment = useCallback(
        async (newComment: Comment) => {
            // Skip if this comment already exists (optimistic or duplicate)
            if (
                comments.some(
                    (c) =>
                        c.id === newComment.id ||
                        (c.id.startsWith("optimistic-") &&
                            c.content === newComment.content &&
                            c.author_id === newComment.author_id)
                )
            ) {
                // Replace optimistic with real
                setComments((prev) =>
                    prev.map((c) =>
                        c.id.startsWith("optimistic-") &&
                            c.content === newComment.content &&
                            c.author_id === newComment.author_id
                            ? { ...c, id: newComment.id }
                            : c
                    )
                );
                return;
            }

            // Fetch profile for the new comment author
            const supabase = createClient();
            const { data: profile } = await supabase
                .from("profiles")
                .select("*")
                .eq("id", newComment.author_id)
                .single();

            const commentWithAuthor: CommentWithAuthor = {
                ...newComment,
                profiles: profile || {
                    id: newComment.author_id,
                    full_name: null,
                    username: null,
                    avatar_url: null,
                    bio: null,
                    created_at: newComment.created_at,
                    updated_at: newComment.created_at,
                },
            };

            setComments((prev) => [...prev, commentWithAuthor]);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        []
    );

    // Real-time subscription for new comments
    useRealtime<Comment>({
        table: "comments",
        filter: `post_id=eq.${postId}`,
        onInsert: (newComment) => {
            if (!localActionRef.current) {
                fetchAndAddComment(newComment);
            }
            localActionRef.current = false;
        },
        onDelete: (deletedComment) => {
            if (!localActionRef.current) {
                setComments((prev) => prev.filter((c) => c.id !== deletedComment.id));
            }
            localActionRef.current = false;
        },
    });

    async function handleSubmit(formData: FormData) {
        const content = formData.get("content") as string;
        if (!content?.trim()) return;
        setSubmitError(null);

        // Optimistically add comment
        const optimisticComment: CommentWithAuthor = {
            id: `optimistic-${Date.now()}`,
            post_id: postId,
            author_id: currentUserId!,
            content: content.trim(),
            created_at: new Date().toISOString(),
            profiles: {
                id: currentUserId!,
                full_name: currentUserName || null,
                username: null,
                avatar_url: null,
                bio: null,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            },
        };
        setComments((prev) => [...prev, optimisticComment]);
        localActionRef.current = true;

        // Clear input immediately
        if (inputRef.current) inputRef.current.value = "";

        startSubmitTransition(async () => {
            const result = await addComment(formData);
            if (result?.error) {
                // Revert optimistic update on error
                setComments((prev) =>
                    prev.filter((c) => c.id !== optimisticComment.id)
                );
                setSubmitError(result.error);
                if (inputRef.current) inputRef.current.value = content;
            }
        });
    }

    async function handleDelete(commentId: string) {
        setDeletingId(commentId);
        localActionRef.current = true;
        // Optimistically remove
        setComments((prev) => prev.filter((c) => c.id !== commentId));

        const result = await deleteComment(commentId, postId);
        if (result?.error) {
            // Revert on error
            setComments(initialComments);
        }
        setDeletingId(null);
    }

    return (
        <div className="space-y-6">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                Comments ({comments.length})
            </h3>

            {/* Comment Form */}
            {currentUserId ? (
                <form action={handleSubmit} className="space-y-2">
                    <input type="hidden" name="postId" value={postId} />
                    <div className="flex gap-3">
                        <input
                            ref={inputRef}
                            name="content"
                            type="text"
                            required
                            disabled={isSubmitting}
                            placeholder="Add a comment..."
                            className="flex-1 rounded-xl border border-zinc-200 bg-white py-2.5 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 disabled:opacity-50 disabled:cursor-not-allowed dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-violet-500"
                        />
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                        >
                            {isSubmitting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Send className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                    {submitError && (
                        <p className="text-xs text-red-600 dark:text-red-400 pl-1">{submitError}</p>
                    )}
                </form>
            ) : (
                <p className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    Sign in to leave a comment
                </p>
            )}

            {/* Comments List */}
            <div className="space-y-4">
                {comments.length === 0 ? (
                    <p className="text-center text-sm text-zinc-400 dark:text-zinc-500 py-8">
                        No comments yet. Be the first to comment!
                    </p>
                ) : (
                    comments.map((comment) => {
                        const isOptimistic = comment.id.startsWith("optimistic-");
                        return (
                            <div
                                key={comment.id}
                                className={`group flex gap-3 rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 transition-all hover:bg-zinc-50 dark:border-zinc-800/50 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/50 ${isOptimistic ? "opacity-60" : "opacity-100"}`}
                            >
                                <Link
                                    href={`/profile/${comment.author_id}`}
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-indigo-400 text-xs font-semibold text-white transition-transform hover:scale-110"
                                >
                                    {getInitials(comment.profiles?.full_name)}
                                </Link>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Link
                                            href={`/profile/${comment.author_id}`}
                                            className="text-sm font-semibold text-zinc-900 hover:text-violet-600 transition-colors dark:text-zinc-100 dark:hover:text-violet-400"
                                        >
                                            {comment.profiles?.full_name ||
                                                comment.profiles?.username ||
                                                "Anonymous"}
                                        </Link>
                                        <span className="text-xs text-zinc-400 dark:text-zinc-500">
                                            {isOptimistic ? "just now" : formatDate(comment.created_at)}
                                        </span>
                                        {isOptimistic && (
                                            <Loader2 className="h-3 w-3 animate-spin text-zinc-400" />
                                        )}
                                    </div>
                                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                        {comment.content}
                                    </p>
                                </div>
                                {currentUserId === comment.author_id && !isOptimistic && (
                                    <button
                                        onClick={() => handleDelete(comment.id)}
                                        disabled={deletingId === comment.id}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity self-start p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950/50"
                                    >
                                        {deletingId === comment.id ? (
                                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        ) : (
                                            <Trash2 className="h-3.5 w-3.5" />
                                        )}
                                    </button>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
