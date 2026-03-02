import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PostNotFound() {
    return (
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-12">
            <div className="text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
                    Post Not Found
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 mb-6">
                    This post may have been deleted or doesn&apos;t exist.
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to feed
                </Link>
            </div>
        </div>
    );
}
