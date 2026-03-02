import { Suspense } from "react";
import { getPosts } from "@/actions/posts";
import { getUserLikes } from "@/actions/likes";
import { getUser } from "@/actions/auth";
import { PostFeed } from "@/components/PostFeed";
import { CategoryFilter } from "@/components/CategoryFilter";
import type { Category } from "@/lib/types/database";
import { Users, Calendar, MessageCircle, Heart } from "lucide-react";

interface HomePageProps {
  searchParams: Promise<{ category?: Category }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const category = params.category;

  const [posts, user] = await Promise.all([getPosts(category), getUser()]);

  let userLikedPostIds: string[] = [];
  if (user) {
    userLikedPostIds = await getUserLikes(user.id);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Hero Section */}
      <section className="mb-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 p-8 sm:p-12 text-white">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 h-56 w-56 rounded-full bg-indigo-400/20 blur-3xl" />

          <div className="relative">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Your community awaits
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Welcome to NeighborHub
            </h1>
            <p className="text-lg text-white/80 max-w-xl">
              Connect with your neighbors, share events, help each other out,
              and build a stronger community together.
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Users, label: "Neighbors", value: "Local" },
                { icon: Calendar, label: "Events", value: "Shared" },
                { icon: MessageCircle, label: "Discussions", value: "Active" },
                { icon: Heart, label: "Connections", value: "Growing" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl bg-white/10 p-3 backdrop-blur-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{value}</div>
                    <div className="text-xs text-white/60">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mb-6">
        <CategoryFilter activeCategory={category || "all"} />
      </section>

      {/* Feed */}
      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                  <div className="space-y-2">
                    <div className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-2.5 w-16 rounded bg-zinc-100 dark:bg-zinc-800" />
                  </div>
                </div>
                <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800 mb-2" />
                <div className="h-3 w-full rounded bg-zinc-100 dark:bg-zinc-800 mb-1" />
                <div className="h-3 w-2/3 rounded bg-zinc-100 dark:bg-zinc-800" />
              </div>
            ))}
          </div>
        }
      >
        <PostFeed
          posts={posts}
          userLikedPostIds={userLikedPostIds}
          currentUserId={user?.id || null}
        />
      </Suspense>
    </div>
  );
}
