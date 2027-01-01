import Image from "next/image";
import ScrollReveal from "../../scroll-reveal";

const systemServices = [
    { label: "Web Development", icon: "web" },
    { label: "AI & Automation", icon: "ai" },
    { label: "Integrations", icon: "integration" },
    { label: "Custom Systems", icon: "systems" },
] as const;

function ServiceIcon({ type }: { type: string }) {
    const common = {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
    };

    return (
        <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" {...common}>
            {type === "web" && (
                <>
                    <rect x="3" y="4" width="18" height="16" rx="3" />
                    <path d="M3 9h18M8 6.5h.01M11 6.5h.01" />
                    <path d="m9 13-2 2 2 2m6-4 2 2-2 2" />
                </>
            )}

            {type === "ai" && (
                <>
                    <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
                    <circle cx="12" cy="12" r="4" />
                </>
            )}

            {type === "integration" && (
                <>
                    <path d="M8 8 5 11a4 4 0 0 0 6 6l3-3m2-2 3-3a4 4 0 0 0-6-6l-3 3" />
                    <path d="m9 15 6-6" />
                </>
            )}

            {type === "systems" && (
                <>
                    <rect x="3" y="4" width="18" height="16" rx="3" />
                    <path d="M8 8h8M8 12h8M8 16h4" />
                </>
            )}
        </svg>
    );
}

export default function WebsiteSystemSection() {
    return (
        <section
            id="website-systems"
            className="relative isolate overflow-hidden"
        >
            <ScrollReveal />

            <div className="relative mx-auto min-h-[650px] max-w-[1440px] px-6 pb-16 pt-16 sm:px-8 md:px-10 lg:min-h-[650px] lg:px-9 lg:py-20">

                {/* Introduction */}
                <div className="website-reveal relative z-20 max-w-[420px]">

                    <p className="mb-2 font-technical text-[10px] font-medium uppercase tracking-wide text-brand">
                        From Website to Workflow
                    </p>

                    <h2 className="font-heading text-[30px] leading-[1.17] font-bold tracking-[-0.045em] text-[#0B1B40] sm:text-[36px]">
                        Your website can do{" "}
                        <span className="bg-gradient-to-r from-[#287AFF] to-[#7547F5] bg-clip-text text-transparent">
                            more
                        </span>
                        <br />
                        than generate inquiries.
                    </h2>

                    <p className="mt-4 max-w-[370px] font-body text-[12px] leading-[1.55] text-[#607493]">
                        When someone contacts your business, the work doesn't have to stop
                        at the form submission. Releaz can connect your website to the
                        systems behind your business, so information can be processed,
                        routed, recorded, and followed up through a coordinated workflow.
                    </p>
                </div>

                {/* Connected business system illustration */}
                <div className="website-reveal-image relative mx-auto h-[230px] w-full max-w-[850px] sm:h-[400px] md:h-[250px] md:mr-8 md:w-[73%] xl:absolute xl:right-0 xl:top-[150px] xl:mt-0 xl:mr-0 xl:h-[460px] xl:w-[88%] xl:max-w-none">

                    <Image
                        src="/images/website-business-system.png"
                        alt="A connected business system linking a website with AI automation, CRM, forms, email, database, team workflows, and automated follow-ups"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1279px) 78vw, 88vw"
                        className="object-contain object-center"
                    />
                </div>

                {/* Closing statement */}
                <div className="website-reveal relative z-20 mt-7 lg:absolute lg:bottom-9 lg:left-9 lg:mt-0">

                    <p className="font-body text-[13px] text-[#263B5C]">
                        That's not just a website.
                    </p>

                    <h3 className="mt-0.5 font-heading text-[24px] leading-tight font-bold tracking-[-0.04em] text-transparent bg-gradient-to-r from-[#347EFF] to-[#7547F5] bg-clip-text sm:text-[27px]">
                        That's a business system.
                    </h3>

                    {/* Service indicators */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">

                        {systemServices.map((service, index) => (
                            <div
                                key={service.label}
                                className={`website-reveal website-delay-${index + 1} flex items-center gap-1.5`}
                            >
                                <span className="flex size-6 items-center justify-center rounded-full border border-[#D5E5FF] bg-white text-brand shadow-sm">
                                    <ServiceIcon type={service.icon} />
                                </span>

                                <span className="font-body text-[9px] font-medium text-[#314765]">
                                    {service.label}
                                </span>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </section>
    );
}
