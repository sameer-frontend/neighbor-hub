export default function ProfileLoading() {
    return (
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-3">
                {/* Profile sidebar skeleton */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                        <div className="flex flex-col items-center gap-3">
                            <div className="h-20 w-20 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                            <div className="h-5 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
                            <div className="h-3.5 w-24 rounded bg-zinc-100 dark:bg-zinc-700" />
                            <div className="mt-2 space-y-2 w-full">
                                <div className="h-3 w-full rounded bg-zinc-100 dark:bg-zinc-700" />
                                <div className="h-3 w-4/5 rounded bg-zinc-100 dark:bg-zinc-700" />
                            </div>
                        </div>
                    </div>
                    <div className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
                        <div className="h-5 w-28 rounded bg-zinc-200 dark:bg-zinc-800" />
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="space-y-1.5">
                                <div className="h-3 w-20 rounded bg-zinc-100 dark:bg-zinc-700" />
                                <div className="h-10 w-full rounded-xl bg-zinc-100 dark:bg-zinc-800" />
                            </div>
                        ))}
                        <div className="h-11 w-full rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                    </div>
                </div>

                {/* Posts skeleton */}
                <div className="lg:col-span-2">
                    <div className="mb-6 h-6 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="grid gap-4 sm:grid-cols-2">
                        {[...Array(4)].map((_, i) => (
                            <div
                                key={i}
                                className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                                style={{ animationDelay: `${i * 80}ms` }}
                            >
                                <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800 mb-3" />
                                <div className="space-y-2">
                                    <div className="h-3 w-full rounded bg-zinc-100 dark:bg-zinc-700" />
                                    <div className="h-3 w-2/3 rounded bg-zinc-100 dark:bg-zinc-700" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
