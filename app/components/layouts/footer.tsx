import Image from "next/image";
import Link from "next/link";
import CurrentYear from "./current-year";
import ScrollReveal from "../scroll-reveal";

const services = [
    { label: "AI & Business Automation", href: "#automation" },
    { label: "Business Integrations", href: "#business-integrations" },
    { label: "Web Development", href: "#web-development" },
    { label: "Custom Business Systems", href: "#custom-systems" },
];

const companyLinks = [
    { label: "How We Work", href: "#process" },
    { label: "About Releaz", href: "#approach" },
    { label: "Why Releaz", href: "#why-releaz" },
    { label: "Contact", href: "#contact" },
];

export default function Footer() {
    return (
        <footer className="footer-background relative overflow-hidden text-white">
            <ScrollReveal />

            <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-12 sm:px-8 sm:pt-14 lg:px-9">

                {/* Main footer columns */}
                <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.65fr_1fr_0.9fr_1.15fr] lg:gap-8">

                    {/* Brand column */}
                    <div className="footer-reveal footer-delay-1 min-w-0">
                        <Link
                            href="/"
                            aria-label="Releaz homepage"
                            className="relative block h-16 w-[125px] cursor-pointer"
                        >
                            <Image
                                src="/images/logo-white.png"
                                alt="Releaz"
                                fill
                                priority
                                sizes="200px"
                                className="object-contain"
                            />
                        </Link>

                        <h2 className="mt-3 font-heading text-[21px] leading-[1.2] font-bold tracking-[-0.035em]">
                            Build Less Manually.
                            <br />
                            <span className="bg-gradient-to-r from-[#398BFF] to-[#9161F5] bg-clip-text text-transparent">
                                Grow More Intelligently.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-[340px] font-body text-[11px] leading-[1.5] text-[#B5C1D9]">
                            We build AI-powered automation, connected business systems,
                            and modern websites designed around the way your business works.
                        </p>

                        {/* Service keywords */}
                        <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#344B78] bg-[#101D3C]/70 px-3 py-2">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                className="size-4 text-[#438CFF]"
                                aria-hidden="true"
                            >
                                <rect x="5" y="5" width="14" height="14" rx="2" />
                                <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" />
                            </svg>

                            {["AI", "AUTOMATION", "WEB", "SYSTEMS"].map((item, index) => (
                                <span key={item} className="flex items-center gap-2">
                                    <span className="font-technical text-[9px] tracking-wide text-[#D3DDF0]">
                                        {item}
                                    </span>

                                    {index !== 3 && (
                                        <span className="text-[9px] text-[#526A99]">
                                            •
                                        </span>
                                    )}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Services column */}
                    <div className="footer-reveal footer-delay-2 border-l border-[#26385F] pl-5 lg:pl-6">
                        <div className="mb-6 flex items-center gap-3">
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="size-7 text-[#347EFF]"
                                aria-hidden="true"
                            >
                                <path d="m12 2 10 5-10 5L2 7l10-5Zm-10 9 10 5 10-5v3l-10 5-10-5v-3Zm0 6 10 5 10-5v3l-10 5-10-5v-3Z" />
                            </svg>

                            <h3 className="font-heading text-[14px] font-bold uppercase tracking-[-0.02em]">
                                Services
                            </h3>
                        </div>

                        <ul className="space-y-4">
                            {services.map((service) => (
                                <li key={service.label}>
                                    <Link
                                        href={service.href}
                                        className="cursor-pointer font-body text-[11px] text-[#D0D8E8] transition-colors hover:text-[#5795FF]"
                                    >
                                        {service.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company column */}
                    <div className="footer-reveal footer-delay-3 border-l border-[#26385F] pl-5 lg:pl-6">
                        <div className="mb-6 flex items-center gap-3">
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="size-7 text-[#347EFF]"
                                aria-hidden="true"
                            >
                                <path d="M3 21V5l9-3v19H3Zm11 0V9l7-3v15h-7ZM6 7h2v3H6V7Zm0 4h2v3H6v-3Zm0 4h2v3H6v-3Zm4-8h2v3h-2V7Zm0 4h2v3h-2v-3Zm0 4h2v3h-2v-3Zm6-3h2v3h-2v-3Zm0 4h2v3h-2v-3Z" />
                            </svg>

                            <h3 className="font-heading text-[14px] font-bold uppercase tracking-[-0.02em]">
                                Company
                            </h3>
                        </div>

                        <ul className="space-y-4">
                            {companyLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="group flex cursor-pointer items-center justify-between gap-3 font-body text-[11px] text-[#D0D8E8] transition-colors hover:text-[#5795FF]"
                                    >
                                        {item.label}

                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                                            aria-hidden="true"
                                        >
                                            <path d="m9 18 6-6-6-6" />
                                        </svg>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact column */}
                    <div className="footer-reveal footer-delay-4 border-l border-[#26385F] pl-5 lg:pl-6">
                        <div className="mb-6 flex items-center gap-3">
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="size-7 text-[#347EFF]"
                                aria-hidden="true"
                            >
                                <path d="M2 11.5 22 2l-7.8 20-3.6-8.1L2 11.5Zm10.1 1.4 3.4 2.5 3.5-9.1-6.9 6.6Z" />
                            </svg>

                            <h3 className="font-heading text-[14px] font-bold uppercase tracking-[-0.02em]">
                                Let's Connect
                            </h3>
                        </div>

                        <p className="max-w-[230px] font-body text-[11px] leading-[1.55] text-[#D0D8E8]">
                            Let's discuss what you're building and where your business could
                            work smarter.
                        </p>

                        <Link
                            href="#contact"
                            className="group mt-5 inline-flex min-w-[140px] cursor-pointer items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#287EFF] to-[#8050EE] px-5 py-3 font-body text-[11px] font-semibold text-white shadow-[0_5px_20px_rgba(48,110,255,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(48,110,255,0.4)]"
                        >
                            Let's Talk
                            <span className="transition-transform group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Bottom footer */}
                <div className="footer-reveal footer-delay-2 flex flex-col gap-4 border-t border-[#26385F] py-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-body text-[10px] text-[#C1CADB]">
                        © <CurrentYear /> Releaz. All Rights Reserved.
                    </p>

                    <div className="flex flex-wrap items-center gap-2 font-body text-[10px] text-[#C1CADB]">
                        <span>Built with purpose.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}