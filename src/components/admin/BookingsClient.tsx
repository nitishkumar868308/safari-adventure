
"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Search,
    CalendarDays,
    Users,
    Eye,
    Trash2,
    X,
    MapPin,
    Mail,
    Phone,
    Clock3,
    Filter,
    ChevronDown,
} from "lucide-react";
import toast from "react-hot-toast";

type BookingStatus = "Pending" | "Confirmed" | "Cancelled" | "Completed";

type Booking = {
    bookingReference?: string;
    packageId?: number | string;
    packageName?: string;
    packagePrice?: number;
    estimatedTotal?: number;
    fullName?: string;
    email?: string;
    phone?: string;
    country?: string;
    travelDate?: string;
    guests?: number;
    specialRequests?: string;
    status?: BookingStatus;
    createdAt?: string;
};

const statuses: BookingStatus[] = [
    "Pending",
    "Confirmed",
    "Cancelled",
    "Completed",
];

const statusStyles: Record<BookingStatus, string> = {
    Pending: "bg-amber-500/10 text-amber-600",
    Confirmed: "bg-emerald-500/10 text-emerald-600",
    Cancelled: "bg-red-500/10 text-red-500",
    Completed: "bg-blue-500/10 text-blue-600",
};

export default function BookingsClient() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [deleteBooking, setDeleteBooking] = useState<Booking | null>(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        try {
            const saved = JSON.parse(
                localStorage.getItem("safariBookings") || "[]"
            );
            setBookings(Array.isArray(saved) ? saved : []);
        } catch {
            setBookings([]);
            toast.error("Could not load saved bookings.");
        } finally {
            setLoaded(true);
        }
    }, []);

    const saveBookings = (updated: Booking[]) => {
        try {
            localStorage.setItem("safariBookings", JSON.stringify(updated));
            setBookings(updated);
            return true;
        } catch {
            toast.error("Could not save changes. Please try again.");
            return false;
        }
    };

    const filteredBookings = useMemo(() => {
        const term = search.trim().toLowerCase();

        return bookings.filter((booking) => {
            const matchesSearch = [
                booking.bookingReference,
                booking.fullName,
                booking.email,
                booking.phone,
                booking.packageName,
            ].some((value) => String(value || "").toLowerCase().includes(term));

            const matchesStatus =
                statusFilter === "All" ||
                (booking.status || "Pending") === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [bookings, search, statusFilter]);

    const updateStatus = (booking: Booking, status: BookingStatus) => {
        const updated = bookings.map((item) =>
            item.bookingReference === booking.bookingReference &&
                item.createdAt === booking.createdAt
                ? { ...item, status }
                : item
        );

        if (saveBookings(updated)) {
            if (
                selectedBooking?.bookingReference === booking.bookingReference &&
                selectedBooking?.createdAt === booking.createdAt
            ) {
                setSelectedBooking({ ...booking, status });
            }
            toast.success(`Booking marked as ${status}.`);
        }
    };

    const confirmDelete = async () => {
        if (!deleteBooking) return;

        setDeleting(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 450));

            const index = bookings.findIndex(
                (item) =>
                    item.bookingReference === deleteBooking.bookingReference &&
                    item.createdAt === deleteBooking.createdAt
            );

            if (index === -1) {
                toast.error("Booking could not be found.");
                return;
            }

            const updated = bookings.filter((_, itemIndex) => itemIndex !== index);

            if (saveBookings(updated)) {
                toast.success("Booking deleted successfully.");
                setDeleteBooking(null);

                if (
                    selectedBooking?.bookingReference === deleteBooking.bookingReference &&
                    selectedBooking?.createdAt === deleteBooking.createdAt
                ) {
                    setSelectedBooking(null);
                }
            }
        } finally {
            setDeleting(false);
        }
    };

    const formatDate = (value?: string) => {
        if (!value) return "Not provided";
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return "Not provided";

        return date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatCurrency = (value?: number) =>
        `$${Number(value || 0).toLocaleString("en-US")}`;

    if (!loaded) {
        return (
            <div className="space-y-5">
                <div className="h-20 animate-pulse rounded-2xl bg-[var(--secondary)]/50" />
                <div className="h-16 animate-pulse rounded-2xl bg-[var(--secondary)]/50" />
                <div className="h-80 animate-pulse rounded-2xl bg-[var(--secondary)]/50" />
            </div>
        );
    }

    return (
        <div className="space-y-7">
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bb8c45]">
                        Booking management
                    </p>
                    <h1 className="mt-2 font-heading text-3xl md:text-4xl">
                        Safari Bookings
                    </h1>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                        View and manage customer booking requests.
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3">
                    <p className="text-xs text-[var(--muted)]">Total bookings</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums">{bookings.length}</p>
                </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statuses.map((status) => {
                    const count = bookings.filter(
                        (booking) => (booking.status || "Pending") === status
                    ).length;

                    return (
                        <button
                            type="button"
                            key={status}
                            onClick={() => setStatusFilter(statusFilter === status ? "All" : status)}
                            className={`rounded-2xl border bg-[var(--surface)] p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md ${statusFilter === status
                                    ? "border-[var(--accent)] ring-1 ring-[var(--accent)]"
                                    : "border-[var(--border)]"
                                }`}
                        >
                            <p className="text-sm text-[var(--muted)]">{status}</p>
                            <p className="mt-2 text-3xl font-bold tabular-nums">{count}</p>
                        </button>
                    );
                })}
            </section>

            <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex flex-col gap-4 border-b border-[var(--border)] p-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="font-heading text-2xl">All booking requests</h2>
                        <p className="mt-1 text-xs text-[var(--muted)]">
                            {filteredBookings.length} result(s) found
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative">
                            <Search
                                size={17}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                            />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search customer, email..."
                                className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] pl-10 pr-4 text-sm outline-none focus:border-[var(--accent)] sm:w-64"
                            />
                        </div>

                        <div className="relative">
                            <Filter
                                size={16}
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                            />
                            <select
                                value={statusFilter}
                                onChange={(event) => setStatusFilter(event.target.value)}
                                className="h-11 w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--background)] pl-10 pr-10 text-sm outline-none focus:border-[var(--accent)] sm:w-44"
                            >
                                <option value="All">All statuses</option>
                                {statuses.map((status) => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                            <ChevronDown
                                size={15}
                                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                            />
                        </div>
                    </div>
                </div>

                {filteredBookings.length === 0 ? (
                    <div className="flex min-h-[300px] flex-col items-center justify-center px-5 text-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--background)] text-[var(--muted)]">
                            <CalendarDays size={28} />
                        </span>
                        <h3 className="mt-5 font-semibold">
                            {bookings.length === 0 ? "No bookings yet" : "No matching bookings"}
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">
                            {bookings.length === 0
                                ? "Booking requests submitted through your website will appear here."
                                : "Try changing your search term or status filter."}
                        </p>
                        {(search || statusFilter !== "All") && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("");
                                    setStatusFilter("All");
                                }}
                                className="mt-4 text-sm font-semibold text-[var(--primary)] underline"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] text-left">
                            <thead>
                                <tr className="border-b border-[var(--border)] bg-[var(--background)] text-[10px] uppercase tracking-wider text-[var(--muted)]">
                                    <th className="px-5 py-4 font-semibold">Booking / Customer</th>
                                    <th className="px-5 py-4 font-semibold">Safari package</th>
                                    <th className="px-5 py-4 font-semibold">Travel date</th>
                                    <th className="px-5 py-4 font-semibold">Guests</th>
                                    <th className="px-5 py-4 font-semibold">Status</th>
                                    <th className="px-5 py-4 text-right font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredBookings.map((booking, index) => (
                                    <tr
                                        key={`${booking.bookingReference || "booking"}-${booking.createdAt || index}-${index}`}
                                        className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--background)]/60"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="text-sm font-semibold">
                                                {booking.fullName || "Guest"}
                                            </p>
                                            <p className="mt-1 text-xs text-[var(--muted)]">
                                                {booking.bookingReference || "No reference"}
                                            </p>
                                            <p className="mt-1 text-xs text-[var(--muted)]">
                                                {booking.email || "No email"}
                                            </p>
                                        </td>
                                        <td className="px-5 py-4">
                                            <p className="max-w-[190px] truncate text-sm font-medium">
                                                {booking.packageName || "Safari package"}
                                            </p>
                                            <p className="mt-1 text-xs text-[var(--muted)]">
                                                {formatCurrency(booking.estimatedTotal)}
                                            </p>
                                        </td>
                                        <td className="whitespace-nowrap px-5 py-4 text-sm">
                                            {formatDate(booking.travelDate)}
                                        </td>
                                        <td className="px-5 py-4 text-sm">
                                            <span className="flex items-center gap-2">
                                                <Users size={15} className="text-[var(--muted)]" />
                                                {booking.guests || 1}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <select
                                                value={booking.status || "Pending"}
                                                onChange={(event) =>
                                                    updateStatus(booking, event.target.value as BookingStatus)
                                                }
                                                className={`rounded-full border-0 px-3 py-2 text-xs font-semibold outline-none ${statusStyles[booking.status || "Pending"]}`}
                                            >
                                                {statuses.map((status) => (
                                                    <option key={status} value={status}>{status}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedBooking(booking)}
                                                    aria-label="View booking"
                                                    className="rounded-lg border border-[var(--border)] p-2.5 transition hover:bg-[var(--background)]"
                                                >
                                                    <Eye size={16} />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setDeleteBooking(booking)}
                                                    aria-label="Delete booking"
                                                    className="rounded-lg border border-red-500/20 p-2.5 text-red-500 transition hover:bg-red-500/10"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {selectedBooking && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
                    <div className="my-auto w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl md:p-8">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-widest text-[#bb8c45]">
                                    Booking details
                                </p>
                                <h2 className="mt-2 font-heading text-3xl">
                                    {selectedBooking.fullName || "Guest"}
                                </h2>
                                <p className="mt-1 text-xs text-[var(--muted)]">
                                    {selectedBooking.bookingReference || "No reference"}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedBooking(null)}
                                className="rounded-full border border-[var(--border)] p-2"
                                aria-label="Close details"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="mt-7 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl bg-[var(--background)] p-4">
                                <p className="text-xs text-[var(--muted)]">Safari package</p>
                                <p className="mt-2 text-sm font-semibold">{selectedBooking.packageName || "Not provided"}</p>
                            </div>
                            <div className="rounded-xl bg-[var(--background)] p-4">
                                <p className="text-xs text-[var(--muted)]">Travel date</p>
                                <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                                    <CalendarDays size={15} />{formatDate(selectedBooking.travelDate)}
                                </p>
                            </div>
                            <div className="rounded-xl bg-[var(--background)] p-4">
                                <p className="text-xs text-[var(--muted)]">Guests</p>
                                <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                                    <Users size={15} />{selectedBooking.guests || 1}
                                </p>
                            </div>
                            <div className="rounded-xl bg-[var(--background)] p-4">
                                <p className="text-xs text-[var(--muted)]">Estimated total</p>
                                <p className="mt-2 text-sm font-semibold">{formatCurrency(selectedBooking.estimatedTotal)}</p>
                            </div>
                        </div>

                        <div className="mt-5 space-y-3 text-sm">
                            <p className="flex items-center gap-3"><Mail size={16} className="text-[var(--muted)]" />{selectedBooking.email || "No email provided"}</p>
                            <p className="flex items-center gap-3"><Phone size={16} className="text-[var(--muted)]" />{selectedBooking.phone || "No phone provided"}</p>
                            <p className="flex items-center gap-3"><MapPin size={16} className="text-[var(--muted)]" />{selectedBooking.country || "Country not provided"}</p>
                            <p className="flex items-center gap-3"><Clock3 size={16} className="text-[var(--muted)]" />Submitted: {formatDate(selectedBooking.createdAt)}</p>
                        </div>

                        {selectedBooking.specialRequests && (
                            <div className="mt-5 rounded-xl bg-[var(--background)] p-4">
                                <p className="text-xs font-semibold text-[var(--muted)]">Special requests</p>
                                <p className="mt-2 whitespace-pre-wrap text-sm leading-6">{selectedBooking.specialRequests}</p>
                            </div>
                        )}

                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => setSelectedBooking(null)}
                                className="rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold"
                            >
                                Close
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setDeleteBooking(selectedBooking);
                                    setSelectedBooking(null);
                                }}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white"
                            >
                                <Trash2 size={15} /> Delete booking
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {deleteBooking && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-2xl">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                            <Trash2 size={22} />
                        </div>
                        <h2 className="mt-5 font-heading text-2xl">Delete this booking?</h2>
                        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                            This will permanently remove the booking from this browser's saved data.
                            This action cannot be undone.
                        </p>
                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setDeleteBooking(null)}
                                className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold disabled:opacity-50"
                            >
                                Keep booking
                            </button>
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={confirmDelete}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-red-500 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
                            >
                                {deleting ? (
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                ) : <Trash2 size={15} />}
                                {deleting ? "Deleting..." : "Delete booking"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
