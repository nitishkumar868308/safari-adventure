
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Menu,
    X,
    Compass,
    CalendarCheck,
    MessageSquare,
    Settings,
    ExternalLink,
    PanelLeftClose,
    MapPin
} from "lucide-react";
import ThemeToggle from "@/components/common/ThemeToggle";



const navigation = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
    { label: "Enquiries", href: "/admin/enquiries", icon: MessageSquare },
    { label: "Packages", href: "/admin/packages", icon: Compass },
    { label: "Destinations", href: "/admin/destinations", icon: MapPin },
];



export default function AdminShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close navigation"
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex h-[78px] items-center justify-between border-b border-[var(--border)] px-6">
                    <Link href="/admin" className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#183d32] text-white">
                            <Compass size={22} />
                        </span>
                        <span>
                            <span className="block font-heading text-xl font-bold">Safari Admin</span>
                            <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                                Management panel
                            </span>
                        </span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg p-2 hover:bg-[var(--background)] lg:hidden"
                        aria-label="Close menu"
                    >
                        <X size={19} />
                    </button>
                </div>

                <div className="px-5 pt-8">
                    <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                        Workspace
                    </p>
                    <nav className="space-y-1">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            const active = pathname === item.href;

                            // if (item.comingSoon) {
                            //     return (
                            //         <div
                            //             key={item.href}
                            //             className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-3 text-sm text-[var(--muted)] opacity-60"
                            //             title="This section will be added in the next phase"
                            //         >
                            //             <span className="flex items-center gap-3">
                            //                 <Icon size={18} />
                            //                 {item.label}
                            //             </span>
                            //             <span className="text-[9px] uppercase tracking-wider">Soon</span>
                            //         </div>
                            //     );
                            // }

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active
                                        ? "bg-[#183d32] text-white shadow-md"
                                        : "text-[var(--muted)] hover:bg-[var(--background)] hover:text-[var(--foreground)]"
                                        }`}
                                >
                                    <Icon size={18} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="mt-auto border-t border-[var(--border)] p-5">
                    <Link
                        href="/"
                        target="_blank"
                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[var(--muted)] transition hover:bg-[var(--background)] hover:text-[var(--foreground)]"
                    >
                        <ExternalLink size={17} />
                        View Website
                    </Link>
                    <div className="mt-2 flex items-center gap-3 rounded-xl bg-[var(--background)] p-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#183d32] text-sm font-bold text-white">
                            A
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">Administrator</p>
                            <p className="text-xs text-[var(--muted)]">Demo account</p>
                        </div>
                        <PanelLeftClose size={17} className="text-[var(--muted)]" />
                    </div>
                </div>
            </aside>

            <div className="min-h-screen lg:pl-[270px]">
                <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/95 px-5 backdrop-blur-md md:px-8">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            className="rounded-lg border border-[var(--border)] p-2 lg:hidden"
                            aria-label="Open menu"
                        >
                            <Menu size={20} />
                        </button>
                        <div>
                            <p className="text-sm font-semibold">Admin Workspace</p>
                            <p className="hidden text-xs text-[var(--muted)] sm:block">
                                Manage your safari business
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <span className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#183d32] text-sm font-bold text-white sm:flex">
                            A
                        </span>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1500px] p-5 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
