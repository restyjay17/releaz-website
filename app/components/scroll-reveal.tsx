"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
    useEffect(() => {
        const elements = document.querySelectorAll(
            [
                ".problem-reveal",
                ".approach-reveal",
                ".approach-reveal-image",
                ".services-reveal",
                ".website-reveal",
                ".website-reveal-image",
                ".process-reveal",
                ".process-reveal-image",
                ".why-reveal",
                ".why-reveal-image",
                ".cta-reveal",
                ".footer-reveal",
            ].join(",")
        );

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
            }
        );

        elements.forEach((element) => {
            observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    return null;
}