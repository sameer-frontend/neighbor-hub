import { formatDistanceToNow, format, isToday, isYesterday } from "date-fns";
import type { Category } from "@/lib/types/database";

export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isToday(date)) {
        return formatDistanceToNow(date, { addSuffix: true });
    }
    if (isYesterday(date)) {
        return "Yesterday";
    }
    return format(date, "MMM d, yyyy");
}

export function formatEventDate(dateString: string): string {
    return format(new Date(dateString), "EEE, MMM d 'at' h:mm a");
}

export function getCategoryConfig(category: Category) {
    const configs: Record<
        Category,
        { label: string; color: string; bgColor: string; emoji: string }
    > = {
        event: {
            label: "Event",
            color: "text-violet-700 dark:text-violet-400",
            bgColor: "bg-violet-50 dark:bg-violet-950/50 border-violet-200 dark:border-violet-800",
            emoji: "📅",
        },
        announcement: {
            label: "Announcement",
            color: "text-amber-700 dark:text-amber-400",
            bgColor: "bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800",
            emoji: "📢",
        },
        "help-request": {
            label: "Help Request",
            color: "text-rose-700 dark:text-rose-400",
            bgColor: "bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800",
            emoji: "🤝",
        },
        discussion: {
            label: "Discussion",
            color: "text-sky-700 dark:text-sky-400",
            bgColor: "bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800",
            emoji: "💬",
        },
    };
    return configs[category];
}

export function getInitials(name: string | null): string {
    if (!name) return "?";
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
    return classes.filter(Boolean).join(" ");
}
