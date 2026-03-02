"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function NavigationProgress() {
    const pathname = usePathname();
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const prevPathname = useRef(pathname);

    useEffect(() => {
        if (prevPathname.current === pathname) return;
        prevPathname.current = pathname;

        // Navigation completed — finish the bar
        setProgress(100);
        timerRef.current = setTimeout(() => {
            setVisible(false);
            setProgress(0);
        }, 400);

        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [pathname]);

    // Start progress when a link is clicked (via capture phase)
    useEffect(() => {
        function handleClick(e: MouseEvent) {
            const target = (e.target as HTMLElement).closest("a");
            if (!target) return;
            const href = target.getAttribute("href");
            if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto")) return;

            // Clear any existing animations
            if (intervalRef.current) clearInterval(intervalRef.current);
            if (timerRef.current) clearTimeout(timerRef.current);

            setProgress(0);
            setVisible(true);

            let current = 0;
            intervalRef.current = setInterval(() => {
                // Ease the progress towards 85%, never reaching 100 until navigation done
                current += (85 - current) * 0.12;
                setProgress(Math.min(current, 85));
            }, 100);
        }

        document.addEventListener("click", handleClick, true);
        return () => {
            document.removeEventListener("click", handleClick, true);
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    if (!visible && progress === 0) return null;

    return (
        <div
            className="fixed top-0 left-0 right-0 z-[9999] h-0.5 pointer-events-none"
            aria-hidden="true"
        >
            <div
                className="h-full bg-gradient-to-r from-violet-500 via-indigo-500 to-purple-500 shadow-sm shadow-violet-500/50 transition-all duration-300 ease-out"
                style={{
                    width: `${progress}%`,
                    opacity: visible ? 1 : 0,
                }}
            />
            {/* Glowing tip */}
            <div
                className="absolute top-0 right-0 h-full w-8 bg-gradient-to-r from-transparent to-white/50 blur-sm transition-all duration-300"
                style={{ right: `${100 - progress}%`, opacity: visible ? 1 : 0 }}
            />
        </div>
    );
}
