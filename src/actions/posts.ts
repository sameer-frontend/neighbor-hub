"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Category } from "@/lib/types/database";

export async function getPosts(category?: Category) {
    const supabase = await createClient();

    let query = supabase
        .from("posts")
        .select("*, profiles(*)")
        .order("created_at", { ascending: false });

    if (category) {
        query = query.eq("category", category);
    }

    const { data, error } = await query;

    if (error) {
        console.error("Error fetching posts:", error);
        return [];
    }

    return data;
}

export async function getPost(id: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("posts")
        .select("*, profiles(*)")
        .eq("id", id)
        .single();

    if (error) {
        console.error("Error fetching post:", error);
        return null;
    }

    return data;
}

export async function createPost(formData: FormData) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Not authenticated" };
    }

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const category = formData.get("category") as Category;
    const eventDate = formData.get("eventDate") as string;
    const location = formData.get("location") as string;

    const { data, error } = await supabase
        .from("posts")
        .insert({
            author_id: user.id,
            title,
            content,
            category,
            event_date: eventDate || null,
            location: location || null,
        })
        .select()
        .single();

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/");
    redirect(`/posts/${data.id}`);
}

export async function deletePost(postId: string) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Not authenticated" };
    }

    const { error } = await supabase.from("posts").delete().eq("id", postId);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/");
    redirect("/");
}

export async function getUserPosts(userId: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("posts")
        .select("*, profiles(*)")
        .eq("author_id", userId)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching user posts:", error);
        return [];
    }

    return data;
}
