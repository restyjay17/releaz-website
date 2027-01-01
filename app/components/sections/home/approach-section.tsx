import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../../scroll-reveal";

export default function ApproachSection() {
    return (
        <section
            id="approach"
            className="approach-background relative isolate overflow-hidden text-white"
        >
            <ScrollReveal />

            <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-16 sm:px-8 md:px-10 lg:px-9 lg:pt-40">

                {/* Introduction */}
                <div className="approach-reveal mx-auto max-w-[850px] text-center">

                    <p className="mb-4 font-technical text-[10px] font-medium uppercase tracking-wide text-[#60A5FA]">
                        The Releaz Approach
                    </p>

                    <h2 className="font-heading text-[28px] leading-[1.2] font-bold tracking-[-0.04em] text-white sm:text-[36px] lg:text-[38px]">
                        We don’t just build software.
                        <br className="hidden sm:block" />
                        We build the systems behind your business.
                    </h2>

                    <div className="mx-auto mt-4 max-w-[650px] space-y-2 font-body text-[12px] leading-[1.55] text-white/90 sm:text-[13px]">
                        <p>
                            Your website, customer information, communication tools,
                            internal processes, and business applications shouldn't have
                            to operate as isolated pieces.
                        </p>

                        <p>
                            Releaz brings AI, automation, integrations, and web development
                            together to create practical digital systems around your
                            operations.
                        </p>
                    </div>
                </div>

                {/* System illustration */}
                <div className="approach-reveal-image relative mx-auto mt-8 h-[210px] w-full max-w-[1050px] sm:mt-10 sm:h-[400px] lg:h-[630px]">
                    <Image
                        src="/images/releaz-approach.png"
                        alt="Releaz connected business system showing websites, AI, automation, integrations, business tools, and custom systems working together"
                        fill
                        sizes="(max-width: 768px) 100vw, 850px"
                        className="object-contain"
                    />
                </div>

                {/* Supporting content and CTA */}
                <div className="approach-reveal mx-auto mt-8 max-w-[720px] text-center sm:mt-10">

                    <h3 className="font-heading text-[27px] leading-tight font-bold tracking-[-0.04em] text-[#091A43] sm:text-[34px]">
                        They should work together
                    </h3>

                    <p className="mx-auto mt-3 max-w-[680px] font-body text-[11px] leading-[1.55] text-[#243858] sm:text-[12px]">
                        From improving an existing workflow to building a website
                        connected to the tools behind your business, we focus on how
                        the pieces work together, not just how each piece looks on its own.
                    </p>

                    <Link
                        href="/#services"
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 font-body text-[11px] font-semibold text-white shadow-[0_5px_18px_rgba(22,119,255,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_22px_rgba(22,119,255,0.4)]"
                    >
                        Explore Our Services

                        <span aria-hidden="true" className="text-base leading-none">
                            →
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
