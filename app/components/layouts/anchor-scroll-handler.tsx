
"use client";

import { useEffect } from "react";

export default function AnchorScrollHandler() {
    useEffect(() => {
        const handleAnchorClick = (event: MouseEvent) => {
            if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const target = event.target;

            if (!(target instanceof Element)) return;

            const link = target.closest("a");

            if (!link || link.target === "_blank") return;

            const url = new URL(link.href, window.location.href);

            // Only handle same-page anchor links.
            if (
                url.origin !== window.location.origin ||
                url.pathname !== window.location.pathname ||
                url.search !== window.location.search ||
                !url.hash
            ) {
                return;
            }

            const id = decodeURIComponent(url.hash.slice(1));
            const section = document.getElementById(id);

            if (!section) return;

            // Prevent Next.js from handling this anchor navigation.
            event.preventDefault();

            // Update the URL when necessary.
            if (window.location.hash !== url.hash) {
                window.history.pushState(null, "", url.hash);
            }

            // Always scroll, even if the URL hash is unchanged.
            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        };

        // Capture phase: execute before Next.js Link handlers.
        document.addEventListener("click", handleAnchorClick, true);

        return () => {
            document.removeEventListener("click", handleAnchorClick, true);
        };
    }, []);

    return null;
}
