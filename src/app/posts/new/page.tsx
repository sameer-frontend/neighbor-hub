import { PostForm } from "@/components/PostForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "New Post — NeighborHub",
    description: "Share something with your community. Create an event, announcement, help request, or start a discussion.",
};

export default function NewPostPage() {
    return (
        <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
            <div className="mb-8">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400 mb-4"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to feed
                </Link>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                    Create a Post
                </h1>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Share something meaningful with your community
                </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <PostForm />
            </div>
        </div>
    );
}
