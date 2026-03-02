import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/actions/auth";
import {
    Home,
    PlusCircle,
    User,
    LogOut,
    LogIn,
    Menu,
} from "lucide-react";

export async function Navbar() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    let profile = null;
    if (user) {
        const { data } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single();
        profile = data;
    }

    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-white/70 backdrop-blur-xl dark:bg-zinc-950/70">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25 transition-transform group-hover:scale-105">
                        <Home className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-violet-700 to-indigo-600 bg-clip-text text-transparent dark:from-violet-400 dark:to-indigo-400">
                        NeighborHub
                    </span>
                </Link>

                <div className="flex items-center gap-2">
                    {user ? (
                        <>
                            <Link
                                href="/posts/new"
                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5 active:translate-y-0"
                            >
                                <PlusCircle className="h-4 w-4" />
                                <span className="hidden sm:inline">New Post</span>
                            </Link>
                            <Link
                                href="/profile"
                                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition-all hover:bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                            >
                                <User className="h-4 w-4" />
                                <span className="hidden sm:inline">
                                    {profile?.full_name || profile?.username || "Profile"}
                                </span>
                            </Link>
                            <form action={signOut}>
                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-500 transition-all hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-red-950 dark:hover:text-red-400 dark:hover:border-red-800"
                                >
                                    <LogOut className="h-4 w-4" />
                                </button>
                            </form>
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5"
                        >
                            <LogIn className="h-4 w-4" />
                            Sign In
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
