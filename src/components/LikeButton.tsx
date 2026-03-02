"use client";

import { useState, useTransition, useRef } from "react";
import { Heart } from "lucide-react";
import { toggleLike } from "@/actions/likes";
import { cn } from "@/lib/utils";
import { useRealtime } from "@/hooks/useRealtime";

interface LikeButtonProps {
    postId: string;
    initialLiked: boolean;
    initialCount: number;
    isAuthenticated: boolean;
}

export function LikeButton({
    postId,
    initialLiked,
    initialCount,
    isAuthenticated,
}: LikeButtonProps) {
    const [liked, setLiked] = useState(initialLiked);
    const [count, setCount] = useState(initialCount);
    const [isPending, startTransition] = useTransition();
    const localActionRef = useRef(false);

    // Real-time subscription on the posts table for likes_count changes
    useRealtime<{ id: string; likes_count: number }>({
        table: "posts",
        filter: `id=eq.${postId}`,
        event: "UPDATE",
        onUpdate: (payload) => {
            // Only update if this wasn't triggered by our own action
            if (!localActionRef.current) {
                setCount(payload.new.likes_count);
            }
            localActionRef.current = false;
        },
    });

    function handleClick() {
        if (!isAuthenticated) return;

        const newLiked = !liked;
        setLiked(newLiked);
        setCount((prev) => (newLiked ? prev + 1 : prev - 1));
        localActionRef.current = true;

        startTransition(async () => {
            const result = await toggleLike(postId);
            if (result.error) {
                // Revert on error
                setLiked(!newLiked);
                setCount((prev) => (newLiked ? prev - 1 : prev + 1));
                localActionRef.current = false;
            }
        });
    }

    return (
        <button
            onClick={handleClick}
            disabled={isPending || !isAuthenticated}
            className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm transition-all",
                liked
                    ? "bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400"
                    : "text-zinc-500 hover:bg-rose-50 hover:text-rose-600 dark:text-zinc-400 dark:hover:bg-rose-950/50 dark:hover:text-rose-400",
                !isAuthenticated && "opacity-50 cursor-not-allowed"
            )}
            title={!isAuthenticated ? "Sign in to like posts" : undefined}
        >
            <Heart
                className={cn("h-4 w-4 transition-all", liked && "fill-current scale-110")}
            />
            <span className="text-xs font-medium">{count}</span>
        </button>
    );
}
