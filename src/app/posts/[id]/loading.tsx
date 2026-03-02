export default function PostLoading() {
    return (
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
            {/* Back link skeleton */}
            <div className="mb-6 h-4 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />

            {/* Post article skeleton */}
            <div className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                        <div className="space-y-2">
                            <div className="h-3.5 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
                            <div className="h-3 w-20 rounded bg-zinc-100 dark:bg-zinc-700" />
                        </div>
                    </div>
                    <div className="h-7 w-28 rounded-lg bg-zinc-100 dark:bg-zinc-800" />
                </div>

                <div className="mb-4 h-7 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />

                <div className="mb-6 space-y-2">
                    {[...Array(6)].map((_, i) => (
                        <div
                            key={i}
                            className="h-3.5 rounded bg-zinc-100 dark:bg-zinc-800"
                            style={{ width: `${85 + (i % 2) * 10}%` }}
                        />
                    ))}
                </div>

                <div className="flex items-center gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <div className="h-8 w-16 rounded-lg bg-zinc-100 dark:bg-zinc-800" />
                </div>
            </div>

            {/* Comments skeleton */}
            <div className="mt-8 animate-pulse rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mb-6 h-5 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="mb-6 flex gap-3">
                    <div className="h-10 flex-1 rounded-xl bg-zinc-100 dark:bg-zinc-800" />
                    <div className="h-10 w-16 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                </div>
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
                            <div className="h-8 w-8 shrink-0 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
                                <div className="h-3 w-full rounded bg-zinc-100 dark:bg-zinc-700" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
