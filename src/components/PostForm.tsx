"use client";

import { useState, useTransition } from "react";
import { createPost } from "@/actions/posts";
import type { Category } from "@/lib/types/database";
import { getCategoryConfig } from "@/lib/utils";
import {
    FileText,
    MapPin,
    Calendar,
    Tag,
    Send,
    Sparkles,
} from "lucide-react";

const categories: Category[] = [
    "event",
    "announcement",
    "help-request",
    "discussion",
];

export function PostForm() {
    const [selectedCategory, setSelectedCategory] = useState<Category>("discussion");
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    async function handleSubmit(formData: FormData) {
        setError(null);
        startTransition(async () => {
            const result = await createPost(formData);
            if (result?.error) {
                setError(result.error);
            }
        });
    }

    return (
        <form action={handleSubmit} className="space-y-6">
            <fieldset disabled={isPending} className="m-0 border-0 p-0 min-w-0 space-y-6 transition-opacity disabled:opacity-50 disabled:pointer-events-none">
                {/* Category Selection */}
                <div>
                    <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        <Tag className="h-4 w-4" />
                        Category
                    </label>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {categories.map((cat) => {
                            const config = getCategoryConfig(cat);
                            const isSelected = selectedCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-sm font-medium transition-all ${isSelected
                                        ? "border-violet-500 bg-violet-50 text-violet-700 shadow-lg shadow-violet-500/10 dark:bg-violet-950/50 dark:text-violet-400 dark:border-violet-600"
                                        : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                                        }`}
                                >
                                    <span className="text-2xl">{config.emoji}</span>
                                    {config.label}
                                </button>
                            );
                        })}
                    </div>
                    <input type="hidden" name="category" value={selectedCategory} />
                </div>

                {/* Title */}
                <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        <Sparkles className="h-4 w-4" />
                        Title
                    </label>
                    <input
                        name="title"
                        type="text"
                        required
                        placeholder="Give your post a catchy title..."
                        className="w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-violet-500"
                    />
                </div>

                {/* Content */}
                <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        <FileText className="h-4 w-4" />
                        Content
                    </label>
                    <textarea
                        name="content"
                        required
                        rows={6}
                        placeholder="Share the details with your community..."
                        className="w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-violet-500 resize-none"
                    />
                </div>

                {/* Event-specific fields */}
                {selectedCategory === "event" && (
                    <div className="grid gap-4 sm:grid-cols-2 animate-in slide-in-from-top-2 duration-300">
                        <div>
                            <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                                <Calendar className="h-4 w-4" />
                                Event Date & Time
                            </label>
                            <input
                                name="eventDate"
                                type="datetime-local"
                                className="w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-sm text-zinc-900 transition-all focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-violet-500"
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                                <MapPin className="h-4 w-4" />
                                Location
                            </label>
                            <input
                                name="location"
                                type="text"
                                placeholder="Where is it happening?"
                                className="w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-violet-500"
                            />
                        </div>
                    </div>
                )}

                {/* Help request location */}
                {selectedCategory === "help-request" && (
                    <div className="animate-in slide-in-from-top-2 duration-300">
                        <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                            <MapPin className="h-4 w-4" />
                            Location (optional)
                        </label>
                        <input
                            name="location"
                            type="text"
                            placeholder="Where do you need help?"
                            className="w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-violet-500"
                        />
                    </div>
                )}

                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-400">
                        {error}
                    </div>
                )}

            </fieldset>
            <button
                type="submit"
                disabled={isPending}
                className="flex w-full mt-3 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
                {isPending ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                    <>
                        <Send className="h-4 w-4" />
                        Publish Post
                    </>
                )}
            </button>
        </form>
    );
}
