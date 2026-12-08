
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
    Menu,
    X,
    ArrowUpRight,
    LogIn,
} from "lucide-react";
import ThemeToggle from "@/components/common/ThemeToggle";
import AuthModal from "@/components/auth/AuthModal";

const navItems = [
    { name: "Home", href: "/" },
    { name: "Our Safaris", href: "/packages" },
    { name: "Destinations", href: "/destinations" },
    { name: "About Us", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
];

export default function Header() {
    const pathname = usePathname();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);

    const isActive = (href: string) => {
        if (href === "/") {
            return pathname === "/";
        }

        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const activeClass =
        "rounded-full bg-[#183D32] px-3 py-2 font-semibold !text-white";

    const inactiveClass =
        "text-[var(--foreground)] hover:text-[var(--accent)]";

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-xl">
                <div className="container-width flex h-[82px] items-center justify-between">

                    {/* Logo */}
                    <Link href="/" className="flex shrink-0 items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#183D32] text-xl text-white">
                            S
                        </span>

                        <span>
                            <span className="block font-heading text-xl font-bold tracking-wide">
                                SAFARI
                            </span>
                            <span className="block text-[9px] tracking-[0.32em] text-[var(--muted)]">
                                ADVENTURES
                            </span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-3 xl:flex">
                        {navItems.map((item) => {
                            const active = isActive(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={`whitespace-nowrap text-[12px] transition-all duration-200 ${active
                                            ? activeClass
                                            : inactiveClass
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden shrink-0 items-center gap-2 xl:flex">
                        <ThemeToggle />

                        <button
                            type="button"
                            onClick={() => setAuthOpen(true)}
                            className="flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                            <LogIn size={16} />
                            Login
                        </button>

                        <Link
                            href="/booking"
                            className="group flex items-center gap-2 rounded-full bg-[#183D32] px-5 py-3 text-sm font-semibold !text-white transition-all hover:-translate-y-1 hover:bg-[#245342] hover:shadow-lg"
                        >
                            Plan Your Safari
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex items-center gap-2 xl:hidden">
                        <ThemeToggle />

                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle navigation"
                            aria-expanded={mobileOpen}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)]"
                        >
                            {mobileOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileOpen && (
                    <div className="border-t border-[var(--border)] bg-[var(--background)] p-5 shadow-xl xl:hidden">
                        <nav className="flex flex-col gap-1">
                            {navItems.map((item) => {
                                const active = isActive(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        aria-current={active ? "page" : undefined}
                                        onClick={() => setMobileOpen(false)}
                                        className={`rounded-xl px-4 py-3 text-sm transition-all ${active
                                                ? "bg-[#183D32] font-semibold !text-white"
                                                : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                                            }`}
                                    >
                                        {item.name}
                                    </Link>
                                );
                            })}

                            <button
                                type="button"
                                onClick={() => {
                                    setMobileOpen(false);
                                    setAuthOpen(true);
                                }}
                                className="mt-3 flex items-center justify-center gap-2 rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)]"
                            >
                                <LogIn size={17} />
                                Login / Sign Up
                            </button>

                            <Link
                                href="/booking"
                                onClick={() => setMobileOpen(false)}
                                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#183D32] px-5 py-3 text-center text-sm font-semibold !text-white"
                            >
                                Plan Your Safari
                                <ArrowUpRight size={17} />
                            </Link>
                        </nav>
                    </div>
                )}
            </header>

            <AuthModal
                isOpen={authOpen}
                onClose={() => setAuthOpen(false)}
            />
        </>
    );
}
