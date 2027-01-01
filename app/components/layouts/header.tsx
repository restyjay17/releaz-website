"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        const desktopQuery = window.matchMedia("(min-width: 1280px)");

        const handleResize = () => {
            if (desktopQuery.matches) {
                setIsMenuOpen(false);
            }
        };

        desktopQuery.addEventListener("change", handleResize);

        return () => {
            desktopQuery.removeEventListener("change", handleResize);
        };
    }, []);

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const navLinks = [
        { label: "Services", href: "/#services" },
        { label: "Approach", href: "/#approach" },
        { label: "Why Releaz", href: "/#why-releaz" },
    ];

    return (
        <header
            className={`
                fixed top-0 left-0 z-50 w-full
                transition-all duration-300 ease-in-out
                ${
                    isScrolled || isMenuOpen
                        ? "bg-[#F3F7FF]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(30,64,175,0.06)] border-b border-[#DCE7F7]"
                        : "bg-transparent"
                }
            `}
        >
            <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10">

                {/* Main header */}
                <div
                    className={`
                        flex items-center justify-between
                        border-b border-[#D9D9D9]/70
                        transition-all duration-300 ease-in-out
                        ${isScrolled ? "py-1" : "py-2"}
                    `}
                >
                    {/* Logo */}
                    <Link
                        href="/"
                        aria-label="Releaz homepage"
                        onClick={() => setIsMenuOpen(false)}
                        className="header-logo-reveal relative block h-14 w-[125px] shrink-0"
                    >
                        <Image
                            src="/images/logo.png"
                            alt="Releaz"
                            fill
                            priority
                            sizes="125px"
                            className="object-contain"
                        />
                    </Link>

                    {/* Desktop navigation */}
                    <nav
                        aria-label="Main navigation"
                        className="hidden xl:block"
                    >
                        <ul className="flex list-none items-center gap-8">
                            {navLinks.map((item, index) => (
                                <li
                                    key={item.href}
                                    className={`header-nav-reveal header-delay-${index + 1}`}
                                >
                                    <Link
                                        href={item.href}
                                        className="font-medium text-[0.9rem] transition-colors duration-200 hover:text-brand-purple"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}

                            <li className="header-nav-reveal header-delay-4">
                                <Link
                                    href="/#contact"
                                    className="flex items-center gap-[10px] rounded-[2rem] bg-brand px-4 py-2 text-[0.9rem] text-white transition-all duration-200 hover:bg-brand-darker"
                                >
                                    <span>Start a Project</span>

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 512.8 512"
                                        className="h-[15px] w-[15px] fill-white"
                                        aria-hidden="true"
                                    >
                                        <path d="M500.1,249.89v11.27c-2,8.41-7.08,13.53-12.67,19.74-53.39,59.42-111.17,115.08-164.35,174.74-9.92,12.42-25.31,16.83-38.92,6.97-2.97-2.15-18.6-18.48-20.73-21.53-8.05-11.54-6.98-26.73,2.35-37.13l101.91-108.03H39.91c-.1,0,.32-1.4-.67-1.86-7.4-3.37-11.62-3.81-16.06-11.93-5.62-10.29-5.89-42.53-.63-52.91,2.59-5.12,12.07-13.16,17.84-13.16h326.36l-1.4-2.82-100.52-106.13c-8.25-10.96-9.23-23.63-1.4-37.14,1.68-2.47,18.3-19.75,20.73-21.53,12.11-8.85,27.87-9.01,37.05,5.09,53.6,59.88,111.4,116.1,165.29,175.68,5.86,6.48,11.53,11.9,13.6,20.68Z" />
                                    </svg>
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Mobile and tablet menu button */}
                    <button
                        type="button"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="header-menu-reveal flex h-11 w-11 items-center justify-center rounded-full text-brand transition-colors duration-200 hover:bg-brand/10 xl:hidden"
                    >
                        {isMenuOpen ? (
                            <svg
                                className="h-6 w-6"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                aria-hidden="true"
                            >
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        ) : (
                            <svg
                                className="h-6 w-6"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                aria-hidden="true"
                            >
                                <path d="M3 6h18M3 12h18M3 18h18" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile and tablet navigation */}
                <nav
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    aria-hidden={!isMenuOpen}
                    inert={!isMenuOpen}
                    className={`
                        grid overflow-hidden
                        transition-[grid-template-rows,opacity,transform]
                        duration-300 ease-in-out xl:hidden
                        ${
                            isMenuOpen
                                ? "grid-rows-[1fr] opacity-100 translate-y-0"
                                : "grid-rows-[0fr] opacity-0 -translate-y-2"
                        }
                    `}
                >
                    <div className="min-h-0 overflow-hidden">
                        <div className="flex flex-col gap-2 py-5">

                            {navLinks.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="rounded-lg px-4 py-3 font-medium text-[#111827] transition-colors duration-200 hover:bg-brand/10 hover:text-brand"
                                >
                                    {item.label}
                                </Link>
                            ))}

                            <Link
                                href="/#contact"
                                onClick={() => setIsMenuOpen(false)}
                                className="mt-3 flex items-center justify-center gap-[10px] rounded-full bg-brand px-5 py-3 text-[0.9rem] text-white transition-all duration-200 hover:bg-brand-darker"
                            >
                                <span>Start a Project</span>

                                <span aria-hidden="true">→</span>
                            </Link>

                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;