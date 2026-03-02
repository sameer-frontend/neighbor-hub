"use client";

import { useEffect, useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import type { RealtimeChannel } from "@supabase/supabase-js";

type RealtimeEvent = "INSERT" | "UPDATE" | "DELETE";

interface UseRealtimeOptions<T> {
    table: string;
    schema?: string;
    filter?: string;
    event?: RealtimeEvent | "*";
    onInsert?: (payload: T) => void;
    onUpdate?: (payload: { new: T; old: T }) => void;
    onDelete?: (payload: T) => void;
    enabled?: boolean;
}

export function useRealtime<T = Record<string, unknown>>({
    table,
    schema = "public",
    filter,
    event = "*",
    onInsert,
    onUpdate,
    onDelete,
    enabled = true,
}: UseRealtimeOptions<T>) {
    const channelRef = useRef<RealtimeChannel | null>(null);

    const onInsertRef = useRef(onInsert);
    const onUpdateRef = useRef(onUpdate);
    const onDeleteRef = useRef(onDelete);

    onInsertRef.current = onInsert;
    onUpdateRef.current = onUpdate;
    onDeleteRef.current = onDelete;

    const subscribe = useCallback(() => {
        if (!enabled) return;

        const supabase = createClient();

        const channelConfig: {
            event: string;
            schema: string;
            table: string;
            filter?: string;
        } = {
            event,
            schema,
            table,
        };

        if (filter) {
            channelConfig.filter = filter;
        }

        const channelName = `realtime:${table}:${filter || "all"}:${Date.now()}`;

        const channel = supabase
            .channel(channelName)
            .on(
                "postgres_changes" as never,
                channelConfig as never,
                (payload: { eventType: string; new: T; old: T }) => {
                    if (payload.eventType === "INSERT" && onInsertRef.current) {
                        onInsertRef.current(payload.new);
                    }
                    if (payload.eventType === "UPDATE" && onUpdateRef.current) {
                        onUpdateRef.current({ new: payload.new, old: payload.old });
                    }
                    if (payload.eventType === "DELETE" && onDeleteRef.current) {
                        onDeleteRef.current(payload.old);
                    }
                }
            )
            .subscribe();

        channelRef.current = channel;

        return () => {
            supabase.removeChannel(channel);
        };
    }, [enabled, table, schema, filter, event]);

    useEffect(() => {
        const cleanup = subscribe();
        return () => {
            cleanup?.();
        };
    }, [subscribe]);
}
