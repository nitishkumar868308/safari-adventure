
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    CalendarCheck,
    MessageSquare,
    Compass,
    MapPinned,
    ArrowUpRight,
    Clock3,
    Users,
    ExternalLink,
} from "lucide-react";
import { safariPackages, destinations } from "@/data/safariData";

type StoredRecord = {
    bookingReference?: string;
    packageName?: string;
    fullName?: string;
    name?: string;
    email?: string;
    travelDate?: string;
    guests?: number;
    status?: string;
    createdAt?: string;
};

type Activity = StoredRecord & {
    kind: "Booking" | "Enquiry";
    person: string;
    reference: string;
};

export default function AdminDashboardClient() {
    const [bookings, setBookings] = useState<StoredRecord[]>([]);
    const [enquiries, setEnquiries] = useState<StoredRecord[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        try {
            const savedBookings = JSON.parse(
                localStorage.getItem("safariBookings") || "[]"
            );
            const savedEnquiries = JSON.parse(
                localStorage.getItem("safariEnquiries") || "[]"
            );

            setBookings(Array.isArray(savedBookings) ? savedBookings : []);
            setEnquiries(Array.isArray(savedEnquiries) ? savedEnquiries : []);
        } catch {
            setBookings([]);
            setEnquiries([]);
        } finally {
            setLoaded(true);
        }
    }, []);

    const activities = useMemo<Activity[]>(() => {
        const bookingActivities: Activity[] = bookings.map((item, index) => ({
            ...item,
            kind: "Booking",
            person: item.fullName || item.name || "Guest",
            reference: item.bookingReference || `Booking ${index + 1}`,
        }));

        const enquiryActivities: Activity[] = enquiries.map((item, index) => ({
            ...item,
            kind: "Enquiry",
            person: item.name || item.fullName || "Guest",
            reference: `Enquiry ${index + 1}`,
        }));

        return [...bookingActivities, ...enquiryActivities]
            .sort((a, b) => {
                return new Date(b.createdAt || 0).getTime() -
                    new Date(a.createdAt || 0).getTime();
            })
            .slice(0, 7);
    }, [bookings, enquiries]);

    const stats = [
        {
            label: "Booking Requests",
            value: bookings.length,
            icon: CalendarCheck,
            description: "Saved booking requests",
        },
        {
            label: "Safari Enquiries",
            value: enquiries.length,
            icon: MessageSquare,
            description: "Customer enquiries received",
        },
        {
            label: "Safari Packages",
            value: safariPackages.length,
            icon: Compass,
            description: "Packages listed on website",
        },
        {
            label: "Destinations",
            value: destinations.length,
            icon: MapPinned,
            description: "Destinations listed",
        },
    ];

    const formatDate = (date?: string) => {
        if (!date) return "Date unavailable";

        const parsed = new Date(date);
        if (Number.isNaN(parsed.getTime())) return "Date unavailable";

        return parsed.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    if (!loaded) {
        return (
            <div className="space-y-6">
                <div className="h-24 animate-pulse rounded-2xl bg-[var(--secondary)]/50" />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-36 animate-pulse rounded-2xl bg-[var(--secondary)]/50"
                        />
                    ))}
                </div>
                <div className="h-72 animate-pulse rounded-2xl bg-[var(--secondary)]/50" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bb8c45]">
                        Overview
                    </p>
                    <h1 className="mt-2 font-heading text-3xl md:text-4xl">
                        Dashboard
                    </h1>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                        Welcome to your safari management workspace.
                    </p>
                </div>

                <Link
                    href="/"
                    target="_blank"
                    className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#183d32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285847]"
                >
                    Visit Website <ExternalLink size={15} />
                </Link>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="flex items-center justify-between">
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d5a34a]/15 text-[#bb8c45]">
                                    <Icon size={21} />
                                </span>
                                <ArrowUpRight size={18} className="text-[var(--muted)]" />
                            </div>
                            <p className="mt-5 text-3xl font-bold tabular-nums">
                                {stat.value}
                            </p>
                            <h2 className="mt-1 text-sm font-semibold">{stat.label}</h2>
                            <p className="mt-1 text-xs text-[var(--muted)]">
                                {stat.description}
                            </p>
                        </div>
                    );
                })}
            </section>

            <section className="grid items-start gap-6 xl:grid-cols-[1fr_320px]">
                <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                    <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] p-5 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-heading text-2xl">Recent Activity</h2>
                            <p className="mt-1 text-xs text-[var(--muted)]">
                                Latest booking requests and enquiries
                            </p>
                        </div>
                        <span className="rounded-full bg-[var(--background)] px-3 py-1.5 text-xs text-[var(--muted)]">
                            {activities.length} recent records
                        </span>
                    </div>

                    {activities.length === 0 ? (
                        <div className="flex min-h-[250px] flex-col items-center justify-center px-5 text-center">
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--background)] text-[var(--muted)]">
                                <CalendarCheck size={25} />
                            </span>
                            <h3 className="mt-4 font-semibold">No activity yet</h3>
                            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted)]">
                                Booking requests and safari enquiries submitted through
                                your website will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[650px] text-left">
                                <thead>
                                    <tr className="border-b border-[var(--border)] text-[10px] uppercase tracking-wider text-[var(--muted)]">
                                        <th className="px-5 py-4 font-semibold">Customer</th>
                                        <th className="px-5 py-4 font-semibold">Type</th>
                                        <th className="px-5 py-4 font-semibold">Safari</th>
                                        <th className="px-5 py-4 font-semibold">Date</th>
                                        <th className="px-5 py-4 font-semibold">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {activities.map((item, index) => (
                                        <tr
                                            key={`${item.kind}-${item.createdAt}-${index}`}
                                            className="border-b border-[var(--border)] last:border-0"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="text-sm font-semibold">{item.person}</p>
                                                <p className="mt-1 text-xs text-[var(--muted)]">
                                                    {item.email || "No email provided"}
                                                </p>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${item.kind === "Booking"
                                                        ? "bg-emerald-500/10 text-emerald-600"
                                                        : "bg-amber-500/10 text-amber-600"
                                                    }`}>
                                                    {item.kind}
                                                </span>
                                            </td>
                                            <td className="max-w-[180px] truncate px-5 py-4 text-sm">
                                                {item.packageName || "Safari enquiry"}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 text-xs text-[var(--muted)]">
                                                {formatDate(item.createdAt)}
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className="rounded-full bg-[var(--background)] px-2.5 py-1 text-[10px] font-semibold">
                                                    {item.status || "New"}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="space-y-5">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                        <h2 className="font-heading text-2xl">Quick Summary</h2>
                        <div className="mt-5 space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-sm text-[var(--muted)]">
                                    <Users size={16} /> Total customer requests
                                </span>
                                <strong className="text-sm">
                                    {bookings.length + enquiries.length}
                                </strong>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-sm text-[var(--muted)]">
                                    <CalendarCheck size={16} /> Booking requests
                                </span>
                                <strong className="text-sm">{bookings.length}</strong>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-sm text-[var(--muted)]">
                                    <MessageSquare size={16} /> Enquiries
                                </span>
                                <strong className="text-sm">{enquiries.length}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-[#183d32] p-6 text-white">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                            <Clock3 size={21} />
                        </span>
                        <h3 className="mt-5 font-heading text-2xl">Keep things moving</h3>
                        <p className="mt-2 text-sm leading-6 text-white/70">
                            Check new customer requests regularly and follow up with
                            travellers to discuss availability.
                        </p>
                        <p className="mt-5 text-xs text-white/50">
                            Demo dashboard · Local browser data
                        </p>
                    </div>
                </div>
            </section>

            <p className="text-center text-xs text-[var(--muted)]">
                Safari Admin Dashboard · Frontend demonstration
            </p>
        </div>
    );
}
