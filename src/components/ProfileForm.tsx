"use client";

import { useState, useTransition } from "react";
import { updateProfile } from "@/actions/auth";
import { User, AtSign, FileText, Save } from "lucide-react";
import type { Profile } from "@/lib/types/database";

interface ProfileFormProps {
    profile: Profile;
}

export function ProfileForm({ profile }: ProfileFormProps) {
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const [isPending, startTransition] = useTransition();

    async function handleSubmit(formData: FormData) {
        setError(null);
        setSuccess(false);

        startTransition(async () => {
            const result = await updateProfile(formData);
            if (result?.error) {
                setError(result.error);
            } else {
                setSuccess(true);
                setTimeout(() => setSuccess(false), 3000);
            }
        });
    }

    return (
        <form action={handleSubmit} className="space-y-5">
            <fieldset disabled={isPending} className="m-0 border-0 p-0 min-w-0 space-y-5 transition-opacity disabled:opacity-50 disabled:pointer-events-none">
                <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        <User className="h-4 w-4" />
                        Full Name
                    </label>
                    <input
                        name="fullName"
                        type="text"
                        defaultValue={profile.full_name || ""}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-violet-500"
                    />
                </div>

                <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        <AtSign className="h-4 w-4" />
                        Username
                    </label>
                    <input
                        name="username"
                        type="text"
                        defaultValue={profile.username || ""}
                        placeholder="your_username"
                        className="w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-violet-500"
                    />
                </div>

                <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        <FileText className="h-4 w-4" />
                        Bio
                    </label>
                    <textarea
                        name="bio"
                        rows={4}
                        defaultValue={profile.bio || ""}
                        placeholder="Tell your neighbors about yourself..."
                        className="w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-violet-500 resize-none"
                    />
                </div>

                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-400">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400">
                        Profile updated successfully!
                    </div>
                )}

            </fieldset>
            <button
                type="submit"
                disabled={isPending}
                className="flex mt-3 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
                {isPending ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                    <>
                        <Save className="h-4 w-4" />
                        Save Changes
                    </>
                )}
            </button>
        </form>
    );
}
