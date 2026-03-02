"use client";

import { deletePost } from "@/actions/posts";
import { Trash2 } from "lucide-react";
import { useTransition } from "react";

export function DeletePostButton({ postId }: { postId: string }) {
    const [isPending, startTransition] = useTransition();

    function handleDelete() {
        if (!confirm("Are you sure you want to delete this post?")) return;
        startTransition(async () => {
            await deletePost(postId);
        });
    }

    return (
        <button
            onClick={handleDelete}
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition-all hover:bg-red-50 hover:border-red-300 disabled:opacity-50 dark:border-red-800 dark:bg-zinc-900 dark:text-red-400 dark:hover:bg-red-950/50"
        >
            {isPending ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
            ) : (
                <Trash2 className="h-4 w-4" />
            )}
            Delete
        </button>
    );
}
