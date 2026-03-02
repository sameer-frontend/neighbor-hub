export default function NewPostLoading() {
    return (
        <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
            <div className="mb-8">
                <div className="mb-4 h-4 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-7 w-40 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="mt-1 h-4 w-64 animate-pulse rounded bg-zinc-100 dark:bg-zinc-700" />
            </div>
            <div className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
                {/* Category grid */}
                <div className="space-y-3">
                    <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="grid grid-cols-4 gap-3">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="h-20 rounded-xl bg-zinc-100 dark:bg-zinc-800" />
                        ))}
                    </div>
                </div>
                {/* Title */}
                <div className="space-y-1.5">
                    <div className="h-4 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-11 rounded-xl bg-zinc-100 dark:bg-zinc-800" />
                </div>
                {/* Content */}
                <div className="space-y-1.5">
                    <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-36 rounded-xl bg-zinc-100 dark:bg-zinc-800" />
                </div>
                <div className="h-12 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
            </div>
        </div>
    );
}
