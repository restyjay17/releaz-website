
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../../scroll-reveal";

type Service = {
    number: string;
    title: string;
    slug: string;
    description: string;
    capabilities: string[];
    image: string;
    imageAlt: string;
    button: string;
    icon: "automation" | "integration" | "web" | "systems";
    featured?: boolean;
};

const services: Service[] = [
    {
        number: "01",
        title: "AI & Business Automation",
        slug: "automation",
        description:
            "Turn repetitive work into intelligent workflows. We design and build automated processes that help move information, handle routine tasks, and bring AI into practical business operations.",
        capabilities: [
            "AI-enabled workflows",
            "Business workflow automation",
            "Process automation",
            "AI agents and task assistance",
            "Automated notifications and follow-ups",
            "Document and information processing",
            "Lead and inquiry workflows",
        ],
        image: "/images/service-automation.png",
        imageAlt: "3D AI automation assistant illustration",
        button: "Discuss Automation",
        icon: "automation",
        featured: true,
    },
    {
        number: "02",
        title: "Business Integrations",
        slug: "business-integrations",
        description:
            "Make your business tools work together. We connect websites, CRMs, databases, communication platforms, and other business software so information can move between systems with less manual intervention.",
        capabilities: [
            "API integrations",
            "CRM and website integrations",
            "Webhooks and event-based connections",
            "Email and messaging integrations",
            "Database connections",
            "Third-party software integrations",
            "Cross-platform data flows",
        ],
        image: "/images/service-business-integrations.png",
        imageAlt: "3D interconnected business systems illustration",
        button: "Connect Your Tools",
        icon: "integration",
    },
    {
        number: "03",
        title: "Web Development",
        slug: "web-development",
        description:
            "Build the digital experience your business needs. We build modern websites and web applications designed around your brand, your users, and your business goals, with the potential to connect to the systems behind your operations.",
        capabilities: [
            "Business websites",
            "Landing pages",
            "Custom websites",
            "CMS-powered websites",
            "Web applications",
            "Customer portals",
            "SEO-friendly site architecture",
            "API-connected websites",
        ],
        image: "/images/service-web-development.png",
        imageAlt: "3D website and mobile application illustration",
        button: "Build Your Website",
        icon: "web",
    },
    {
        number: "04",
        title: "Custom Business Systems",
        slug: "custom-systems",
        description:
            "Build the tools your business is missing. When existing software doesn't fit your workflow, we can design custom digital tools around the way your team operates and the information it needs to manage.",
        capabilities: [
            "Internal dashboards",
            "Data management applications",
            "Business portals",
            "Workflow applications",
            "Operational tools",
            "Custom interfaces",
            "Custom CRM interfaces",
            "Connected business platforms",
        ],
        image: "/images/service-custom-systems.png",
        imageAlt: "3D custom business dashboard and software systems illustration",
        button: "Discuss a Custom System",
        icon: "systems",
    },
];

function ServiceIcon({ type }: { type: Service["icon"] }) {
    const common = {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.7,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
    };

    return (
        <svg
            viewBox="0 0 24 24"
            className="size-[18px]"
            aria-hidden="true"
            {...common}
        >
            {type === "automation" && (
                <>
                    <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
                    <path d="m5 5 2.8 2.8m8.4 8.4L19 19m0-14-2.8 2.8m-8.4 8.4L5 19" />
                    <circle cx="12" cy="12" r="4" />
                </>
            )}

            {type === "integration" && (
                <>
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <path d="m8.7 10.5 6.6-4m-6.6 7 6.6 4" />
                </>
            )}

            {type === "web" && (
                <>
                    <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16" />
                </>
            )}

            {type === "systems" && (
                <>
                    <circle cx="12" cy="12" r="3" />
                    <path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.7-.7a8 8 0 0 1-2 1.2l-.3 1.8h-3l-.3-1.8a8 8 0 0 1-2-1.2l-1.7.7-1.5-2.6 1.5-1.1a8 8 0 0 1 0-2.3l-1.5-1.1 1.5-2.6 1.7.7a8 8 0 0 1 2-1.2l.3-1.8h3l.3 1.8a8 8 0 0 1 2 1.2l1.7-.7 1.5 2.6-1.5 1.1a8 8 0 0 1 0 2.2Z" />
                </>
            )}
        </svg>
    );
}

function ServiceCard({ service }: { service: Service }) {
    return (
        <article
            id={service.slug}
            className={`services-reveal services-delay-${Number(service.number)} relative flex min-h-[340px] scroll-mt-28 flex-col overflow-hidden rounded-xl p-5 sm:min-h-[350px] sm:p-6 lg:min-h-[350px] ${
                service.featured
                    ? "bg-[linear-gradient(45deg,_#fff,_#DCE9FF)]"
                    : "border border-white/80 bg-white/75"
            }`}
        >

            {/* Service heading */}
            <div className="relative z-10 flex items-start gap-3">
                <span className="mt-0.5 rounded-sm border border-[#B8D0FA] bg-white/70 px-1.5 py-0.5 font-technical text-[10px] text-[#5576AE]">
                    {service.number}
                </span>

                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-brand">
                    <ServiceIcon type={service.icon} />
                </span>

                <h3 className="max-w-[190px] font-heading text-[14px] leading-[1.2] font-bold text-[#101D3C]">
                    {service.title}
                </h3>
            </div>

            {/* Description */}
            <p className="relative z-10 mt-5 max-w-[65%] font-body text-[11px] leading-[1.5] text-[#536987]">
                {service.description}
            </p>

            {/* Capabilities */}
            <div className="relative z-10 mt-5 max-w-[72%]">
                <p className="mb-2 font-technical text-[10px] font-medium uppercase tracking-[0.12em] text-[#6C83A7]">
                    Capabilities
                </p>

                <ul className="grid grid-cols-1 gap-x-3 gap-y-1 sm:grid-cols-2">
                    {service.capabilities.map((capability) => (
                        <li
                            key={capability}
                            className="flex items-start gap-1.5 font-body text-[10px] leading-[1.4] text-[#435B7D]"
                        >
                            <span className="mt-px shrink-0 text-brand">✓</span>
                            {capability}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Service artwork */}
            <div className={`pointer-events-none absolute bottom-12 right-1 top-[22%] z-0 w-[43%] sm:right-3 sm:w-[35%] md:w-[27%] ${service.number === "02" ? 'w-[35%]' : ''}`}>
                <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 40vw, 220px"
                    className="object-contain object-center"
                />
            </div>

            {/* CTA */}
            <Link
                href={`#contact`}
                className="relative z-10 mt-auto inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-brand px-3 py-2 font-body text-[9px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md sm:mt-4"
            >
                {service.button}

                <span aria-hidden="true" className="text-sm leading-none">
                    →
                </span>
            </Link>
        </article>
    );
}

export default function ServicesSection() {
    return (
        <section
            id="services"
            className="services-background relative overflow-hidden"
        >

            <ScrollReveal />

            <div className="relative mx-auto max-w-[1440px] px-6 pb-16 pt-16 sm:px-8 md:px-10 lg:px-9 lg:py-40">
                
                {/* Section introduction */}
                <div className="services-reveal mb-9 grid grid-cols-1 gap-5 md:grid-cols-[1.2fr_0.9fr] md:items-center md:gap-10">
                    <div>
                        <p className="mb-2 font-technical text-[10px] font-medium uppercase tracking-wide text-brand">
                            What We Build
                        </p>

                        <h2 className="font-heading text-[28px] leading-[1.12] font-bold tracking-[-0.045em] text-[#0B1B40] sm:text-[34px]">
                            One partner. Multiple pieces.
                            <br />
                            One connected system.
                        </h2>
                    </div>

                    <p className="max-w-[470px] border-l border-[#9BAED0] pl-5 font-body text-[11px] leading-[1.6] text-[#647796] md:justify-self-end">
                        Every business works differently. Releaz combines the right
                        technologies and development approaches to help your business
                        improve processes, connect your tools, and build digital
                        experiences that serve a real purpose.
                    </p>
                </div>

                {/* Service cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {services.map((service) => (
                        <ServiceCard key={service.number} service={service} />
                    ))}
                </div>

                {/* Closing message */}
                <div className="services-reveal mt-14 text-center">
                    <div className="mb-3 flex items-center justify-center gap-5">
                        <span className="h-px w-7 bg-[#91B7FF]" />

                        <p className="font-technical text-[9px] font-medium uppercase tracking-wide text-brand">
                            Not every business needs every service
                        </p>

                        <span className="h-px w-7 bg-[#91B7FF]" />
                    </div>

                    <h3 className="font-heading text-[18px] font-semibold tracking-[-0.025em] text-[#0B1B40] sm:text-[20px]">
                        We help you identify the pieces that make sense for yours.
                    </h3>
                </div>
            </div>
        </section>
    );
}
