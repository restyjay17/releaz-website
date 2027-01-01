import ScrollReveal from "../../scroll-reveal";

export default function FinalCTASection() {
    return (
        <section
            id="contact"
            className="final-cta-background relative overflow-hidden"
        >
            <ScrollReveal />

            <div className="mx-auto flex min-h-[380px] max-w-[1100px] flex-col items-center justify-center px-6 py-20 text-center sm:min-h-[420px] sm:px-8">

                {/* Eyebrow */}
                <p className="cta-reveal cta-delay-1 mb-3 font-technical text-[10px] font-medium uppercase tracking-[0.08em] text-brand">
                    Let's Build Something Better
                </p>

                {/* Main heading */}
                <h2 className="cta-reveal cta-delay-2 max-w-[800px] font-heading text-[34px] leading-[1.12] font-bold tracking-[-0.045em] text-[#050505] sm:text-[42px] lg:text-[48px]">
                    Something in your business
                    <br className="hidden sm:block" />
                    <span className="bg-gradient-to-r from-[#347EFF] via-[#526BFF] to-[#8650EA] bg-clip-text text-transparent">
                        {" "}takes too much manual work?
                    </span>
                </h2>

                {/* Supporting description */}
                <p className="cta-reveal cta-delay-3 mt-4 max-w-[560px] font-body text-[13px] leading-[1.45] text-[#26344D] sm:text-[14px]">
                    Tell us what’s slowing your business down. We’ll help identify where
                    automation, AI integrations, web development, or a custom system
                    could make a practical difference.
                </p>

                {/* Primary CTA */}
                <div className="cta-reveal cta-delay-4 mt-7">
                    <a
                        href="mailto:releaz.co@gmail.com?subject=Project%20Inquiry"
                        className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-gradient-to-r from-[#287EFF] to-[#7950ED] py-2 pl-5 pr-2.5 font-body text-[12px] font-semibold text-white shadow-[0_5px_16px_rgba(64,112,255,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(64,112,255,0.35)]"
                    >
                        Start a Conversation

                        <span className="flex size-7 items-center justify-center rounded-full border border-white/50 transition-transform duration-300 group-hover:translate-x-0.5">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="size-4"
                                aria-hidden="true"
                            >
                                <path d="M5 12h14" />
                                <path d="m13 6 6 6-6 6" />
                            </svg>
                        </span>
                    </a>
                </div>

                {/* Reassurance message */}
                <p className="cta-reveal cta-delay-5 mt-7 font-body text-[11px] leading-relaxed text-[#26344D] sm:text-[12px]">
                    You don’t need to know exactly what technology you need. That’s our job.
                </p>
            </div>
        </section>
    );
}