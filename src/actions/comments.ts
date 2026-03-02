"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function getComments(postId: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("comments")
        .select("*, profiles(*)")
        .eq("post_id", postId)
        .order("created_at", { ascending: true });

    if (error) {
        console.error("Error fetching comments:", error);
        return [];
    }

    return data;
}

export async function addComment(formData: FormData) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Not authenticated" };
    }

    const postId = formData.get("postId") as string;
    const content = formData.get("content") as string;

    if (!content?.trim()) {
        return { error: "Comment cannot be empty" };
    }

    const { error } = await supabase.from("comments").insert({
        post_id: postId,
        author_id: user.id,
        content: content.trim(),
    });

    if (error) {
        return { error: error.message };
    }

    revalidatePath(`/posts/${postId}`);
    return { success: true };
}

export async function deleteComment(commentId: string, postId: string) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Not authenticated" };
    }

    const { error } = await supabase
        .from("comments")
        .delete()
        .eq("id", commentId);

    if (error) {
        return { error: error.message };
    }

    revalidatePath(`/posts/${postId}`);
    return { success: true };
}
