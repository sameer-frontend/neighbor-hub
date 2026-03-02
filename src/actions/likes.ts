"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function toggleLike(postId: string) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Not authenticated", liked: false };
    }

    // Check if already liked
    const { data: existingLike } = await supabase
        .from("likes")
        .select("id")
        .eq("post_id", postId)
        .eq("user_id", user.id)
        .single();

    if (existingLike) {
        // Unlike
        const { error } = await supabase
            .from("likes")
            .delete()
            .eq("id", existingLike.id);

        if (error) {
            return { error: error.message, liked: true };
        }

        revalidatePath("/");
        revalidatePath(`/posts/${postId}`);
        return { success: true, liked: false };
    } else {
        // Like
        const { error } = await supabase.from("likes").insert({
            post_id: postId,
            user_id: user.id,
        });

        if (error) {
            return { error: error.message, liked: false };
        }

        revalidatePath("/");
        revalidatePath(`/posts/${postId}`);
        return { success: true, liked: true };
    }
}

export async function getUserLikes(userId: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("likes")
        .select("post_id")
        .eq("user_id", userId);

    if (error) {
        return [];
    }

    return data.map((like) => like.post_id);
}
