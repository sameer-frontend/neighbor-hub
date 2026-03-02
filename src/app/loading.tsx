export default function HomeLoading() {
    return (
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            {/* Hero skeleton */}
            <div className="mb-10 animate-pulse rounded-3xl bg-gradient-to-br from-violet-200 to-indigo-200 dark:from-violet-900/40 dark:to-indigo-900/40 h-56" />

            {/* Filter pills skeleton */}
            <div className="mb-6 flex gap-2">
                {[80, 72, 112, 104, 96].map((w, i) => (
                    <div
                        key={i}
                        className="animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800 h-9"
                        style={{ width: w }}
                    />
                ))}
            </div>

            {/* Post cards skeleton */}
            <div className="grid gap-4 sm:grid-cols-2">
                {[...Array(4)].map((_, i) => (
                    <div
                        key={i}
                        className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                        style={{ animationDelay: `${i * 80}ms` }}
                    >
                        <div className="flex items-center justify-between gap-3 mb-4">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                                <div className="space-y-2">
                                    <div className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
                                    <div className="h-2.5 w-16 rounded bg-zinc-100 dark:bg-zinc-700" />
                                </div>
                            </div>
                            <div className="h-6 w-24 rounded-lg bg-zinc-100 dark:bg-zinc-800" />
                        </div>
                        <div className="h-5 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800 mb-3" />
                        <div className="space-y-2">
                            <div className="h-3 w-full rounded bg-zinc-100 dark:bg-zinc-700" />
                            <div className="h-3 w-5/6 rounded bg-zinc-100 dark:bg-zinc-700" />
                            <div className="h-3 w-2/3 rounded bg-zinc-100 dark:bg-zinc-700" />
                        </div>
                        <div className="mt-4 flex gap-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                            <div className="h-7 w-14 rounded-lg bg-zinc-100 dark:bg-zinc-800" />
                            <div className="h-7 w-14 rounded-lg bg-zinc-100 dark:bg-zinc-800" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
