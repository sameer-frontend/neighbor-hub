"use client";

import { useRouter } from "next/navigation";
import type { Category } from "@/lib/types/database";
import { getCategoryConfig } from "@/lib/utils";

const categories: (Category | "all")[] = [
    "all",
    "event",
    "announcement",
    "help-request",
    "discussion",
];

interface CategoryFilterProps {
    activeCategory: Category | "all";
}

export function CategoryFilter({ activeCategory }: CategoryFilterProps) {
    const router = useRouter();

    function handleFilter(cat: Category | "all") {
        if (cat === "all") {
            router.push("/");
        } else {
            router.push(`/?category=${cat}`);
        }
    }

    return (
        <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
                const isActive = activeCategory === cat;
                if (cat === "all") {
                    return (
                        <button
                            key={cat}
                            onClick={() => handleFilter(cat)}
                            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${isActive
                                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25"
                                    : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                                }`}
                        >
                            All Posts
                        </button>
                    );
                }
                const config = getCategoryConfig(cat);
                return (
                    <button
                        key={cat}
                        onClick={() => handleFilter(cat)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all ${isActive
                                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25"
                                : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                            }`}
                    >
                        <span>{config.emoji}</span>
                        {config.label}
                    </button>
                );
            })}
        </div>
    );
}
