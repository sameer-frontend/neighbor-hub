export default function PublicProfileLoading() {
    return (
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 animate-pulse">
            <div className="mb-6 h-5 w-28 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                    <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                        <div className="flex flex-col items-center">
                            <div className="mb-4 h-20 w-20 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                            <div className="h-6 w-32 rounded bg-zinc-200 dark:bg-zinc-800 mb-2" />
                            <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-zinc-800 mb-3" />
                            <div className="h-4 w-48 rounded bg-zinc-200 dark:bg-zinc-800" />
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-2 space-y-4">
                    <div className="h-6 w-40 rounded bg-zinc-200 dark:bg-zinc-800 mb-6" />
                    <div className="grid gap-4 sm:grid-cols-2">
                        {[1, 2, 3, 4].map((i) => (
                            <div
                                key={i}
                                className="h-52 rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
