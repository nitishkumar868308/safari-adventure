
"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Search, Eye, Trash2, X, Mail, Phone, MapPin,
    CalendarDays, Users, MessageSquare, Filter,
    ChevronDown, Clock3, UserRound, RefreshCw,
} from "lucide-react";
import toast from "react-hot-toast";

type EnquiryStatus = "New" | "Contacted" | "Qualified" | "Closed";

type Enquiry = {
    name?: string;
    email?: string;
    phone?: string;
    destination?: string;
    packageName?: string;
    packageId?: number;
    travelDate?: string;
    guests?: number | string;
    subject?: string;
    message?: string;
    createdAt?: string;
    status?: EnquiryStatus;
};

const statuses: EnquiryStatus[] = [
    "New", "Contacted", "Qualified", "Closed",
];

const statusStyles: Record<EnquiryStatus, string> = {
    New: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    Contacted: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    Qualified: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    Closed: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300",
};

function formatDate(value?: string) {
    if (!value) return "Not provided";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

export default function EnquiriesClient() {
    const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");
    const [selected, setSelected] = useState<Enquiry | null>(null);
    const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem("safariEnquiries");
            const parsed = saved ? JSON.parse(saved) : [];
            setEnquiries(Array.isArray(parsed) ? parsed : []);
        } catch {
            toast.error("Enquiries load nahi ho paayi.");
            setEnquiries([]);
        } finally {
            setLoading(false);
        }
    }, []);

    const saveEnquiries = (updated: Enquiry[]) => {
        setEnquiries(updated);
        localStorage.setItem("safariEnquiries", JSON.stringify(updated));
    };

    const counts = useMemo(() => ({
        All: enquiries.length,
        New: enquiries.filter((item) => (item.status || "New") === "New").length,
        Contacted: enquiries.filter((item) => item.status === "Contacted").length,
        Qualified: enquiries.filter((item) => item.status === "Qualified").length,
        Closed: enquiries.filter((item) => item.status === "Closed").length,
    }), [enquiries]);

    const filtered = useMemo(() => {
        const query = search.toLowerCase().trim();

        return enquiries
            .map((item, index) => ({ item, index }))
            .filter(({ item }) => {
                const matchesSearch = [
                    item.name,
                    item.email,
                    item.phone,
                    item.destination,
                    item.packageName,
                    item.subject,
                ].some((value) => String(value || "").toLowerCase().includes(query));

                const matchesFilter =
                    activeFilter === "All" ||
                    (item.status || "New") === activeFilter;

                return matchesSearch && matchesFilter;
            });
    }, [enquiries, search, activeFilter]);

    const updateStatus = async (index: number, status: EnquiryStatus) => {
        setUpdating(true);

        try {
            const updated = [...enquiries];
            updated[index] = { ...updated[index], status };
            saveEnquiries(updated);

            if (selected) {
                setSelected({ ...updated[index] });
            }

            toast.success(`Enquiry ${status.toLowerCase()} mark ho gayi.`);
        } catch {
            toast.error("Status update nahi ho paya.");
        } finally {
            setUpdating(false);
        }
    };

    const deleteEnquiry = async () => {
        if (deleteIndex === null) return;

        setDeleting(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 400));

            const updated = enquiries.filter((_, index) => index !== deleteIndex);
            saveEnquiries(updated);

            if (selected && enquiries[deleteIndex] === selected) {
                setSelected(null);
            }

            setDeleteIndex(null);
            toast.success("Enquiry delete kar di gayi.");
        } catch {
            toast.error("Enquiry delete nahi ho paayi.");
        } finally {
            setDeleting(false);
        }
    };

    const selectedIndex = selected ? enquiries.indexOf(selected) : -1;

    return (
        <div className="min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-7">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                            Customer Management
                        </p>
                        <h1 className="mt-2 font-heading text-3xl font-semibold sm:text-4xl">
                            Enquiries
                        </h1>
                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Manage customer questions and safari enquiries.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            setLoading(true);
                            try {
                                const saved = localStorage.getItem("safariEnquiries");
                                const parsed = saved ? JSON.parse(saved) : [];
                                setEnquiries(Array.isArray(parsed) ? parsed : []);
                                toast.success("Enquiries refresh.");
                            } catch {
                                toast.error("Refresh nahi ho paya.");
                            } finally {
                                setLoading(false);
                            }
                        }}
                        className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold transition hover:bg-[var(--secondary)]"
                    >
                        <RefreshCw size={16} />
                        Refresh
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                    {[
                        { label: "All Enquiries", value: counts.All },
                        { label: "New", value: counts.New },
                        { label: "Contacted", value: counts.Contacted },
                        { label: "Qualified", value: counts.Qualified },
                        { label: "Closed", value: counts.Closed },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
                        >
                            <p className="text-xs text-[var(--muted)]">{stat.label}</p>
                            <p className="mt-2 text-3xl font-semibold tabular-nums">
                                {loading ? "—" : stat.value}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="relative w-full lg:max-w-md">
                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                            />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search name, email, phone..."
                                className="w-full rounded-xl border border-[var(--border)] bg-transparent py-3 pl-11 pr-4 text-sm outline-none focus:border-[var(--accent)]"
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {["All", ...statuses].map((status) => (
                                <button
                                    key={status}
                                    type="button"
                                    onClick={() => setActiveFilter(status)}
                                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                                        activeFilter === status
                                            ? "bg-[#183d32] text-white"
                                            : "border border-[var(--border)] hover:bg-[var(--secondary)]"
                                    }`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                    <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
                        <div>
                            <h2 className="font-semibold">All Customer Enquiries</h2>
                            <p className="mt-1 text-xs text-[var(--muted)]">
                                {filtered.length} results found
                            </p>
                        </div>
                        <Filter size={18} className="text-[var(--muted)]" />
                    </div>

                    {loading ? (
                        <div className="space-y-4 p-5">
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="h-16 animate-pulse rounded-xl bg-[var(--secondary)]" />
                            ))}
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="px-5 py-16 text-center">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--secondary)]">
                                <MessageSquare size={24} />
                            </div>
                            <h3 className="mt-4 font-semibold">No enquiries found</h3>
                            <p className="mt-2 text-sm text-[var(--muted)]">
                                {search || activeFilter !== "All"
                                    ? "Search ya filter change karke dekhein."
                                    : "Abhi tak koi customer enquiry receive nahi hui hai."}
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[850px] text-left">
                                <thead className="bg-[var(--background)] text-xs uppercase tracking-wider text-[var(--muted)]">
                                    <tr>
                                        <th className="px-5 py-4">Customer</th>
                                        <th className="px-5 py-4">Interest</th>
                                        <th className="px-5 py-4">Date</th>
                                        <th className="px-5 py-4">Status</th>
                                        <th className="px-5 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map(({ item, index }) => (
                                        <tr key={`${index}-${item.createdAt || item.email}`} className="border-t border-[var(--border)]">
                                            <td className="px-5 py-4">
                                                <p className="font-semibold">{item.name || "Unknown customer"}</p>
                                                <p className="mt-1 text-xs text-[var(--muted)]">{item.email || "No email"}</p>
                                            </td>
                                            <td className="px-5 py-4">
                                                <p className="text-sm">{item.packageName || item.destination || item.subject || "General enquiry"}</p>
                                                <p className="mt-1 text-xs text-[var(--muted)]">{item.phone || "No phone"}</p>
                                            </td>
                                            <td className="px-5 py-4 text-sm text-[var(--muted)]">
                                                {formatDate(item.createdAt)}
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status || "New"]}`}>
                                                    {item.status || "New"}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelected(item)}
                                                        title="View enquiry"
                                                        className="rounded-lg border border-[var(--border)] p-2 transition hover:bg-[var(--secondary)]"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setDeleteIndex(index)}
                                                        title="Delete enquiry"
                                                        className="rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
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
                </div>

                <p className="text-xs text-[var(--muted)]">
                    Demo mode: enquiries are stored in this browser&apos;s LocalStorage.
                </p>
            </div>

            {selected && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[var(--surface)] shadow-2xl">
                        <div className="sticky top-0 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] p-5">
                            <div>
                                <h2 className="text-xl font-semibold">Enquiry Details</h2>
                                <p className="mt-1 text-xs text-[var(--muted)]">
                                    Received {formatDate(selected.createdAt)}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelected(null)}
                                className="rounded-full p-2 hover:bg-[var(--secondary)]"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-6 p-5 sm:p-7">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="flex gap-3">
                                    <UserRound className="shrink-0 text-[var(--accent)]" />
                                    <div>
                                        <p className="text-xs text-[var(--muted)]">Customer</p>
                                        <p className="mt-1 font-semibold">{selected.name || "Not provided"}</p>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Mail className="shrink-0 text-[var(--accent)]" />
                                    <div>
                                        <p className="text-xs text-[var(--muted)]">Email</p>
                                        <p className="mt-1 break-all font-semibold">{selected.email || "Not provided"}</p>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Phone className="shrink-0 text-[var(--accent)]" />
                                    <div>
                                        <p className="text-xs text-[var(--muted)]">Phone</p>
                                        <p className="mt-1 font-semibold">{selected.phone || "Not provided"}</p>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <MapPin className="shrink-0 text-[var(--accent)]" />
                                    <div>
                                        <p className="text-xs text-[var(--muted)]">Destination / Package</p>
                                        <p className="mt-1 font-semibold">
                                            {selected.packageName || selected.destination || "Not specified"}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <CalendarDays className="shrink-0 text-[var(--accent)]" />
                                    <div>
                                        <p className="text-xs text-[var(--muted)]">Travel Date</p>
                                        <p className="mt-1 font-semibold">{formatDate(selected.travelDate)}</p>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Users className="shrink-0 text-[var(--accent)]" />
                                    <div>
                                        <p className="text-xs text-[var(--muted)]">Guests</p>
                                        <p className="mt-1 font-semibold">{selected.guests || "Not specified"}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-[var(--background)] p-4">
                                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                    Subject
                                </p>
                                <p className="mt-2 font-semibold">{selected.subject || "Safari enquiry"}</p>
                                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                    Message
                                </p>
                                <p className="mt-2 whitespace-pre-wrap text-sm leading-7">
                                    {selected.message || "No message provided."}
                                </p>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold">Update enquiry status</label>
                                <div className="relative">
                                    <select
                                        value={selected.status || "New"}
                                        disabled={updating || selectedIndex < 0}
                                        onChange={(event) => {
                                            if (selectedIndex >= 0) {
                                                updateStatus(selectedIndex, event.target.value as EnquiryStatus);
                                            }
                                        }}
                                        className="w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                                    >
                                        {statuses.map((status) => (
                                            <option key={status} value={status}>{status}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" size={17} />
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {selected.email && (
                                    <a
                                        href={`mailto:${selected.email}`}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#183d32] px-4 py-3 text-sm font-semibold text-white"
                                    >
                                        <Mail size={16} /> Email Customer
                                    </a>
                                )}
                                {selected.phone && (
                                    <a
                                        href={`tel:${selected.phone}`}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold"
                                    >
                                        <Phone size={16} /> Call Customer
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {deleteIndex !== null && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-md rounded-3xl bg-[var(--surface)] p-6 shadow-2xl">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950">
                            <Trash2 size={22} />
                        </div>
                        <h3 className="mt-5 text-xl font-semibold">Delete this enquiry?</h3>
                        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                            Yeh enquiry permanently is browser ke LocalStorage se remove ho jayegi.
                        </p>
                        <div className="mt-7 flex gap-3">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setDeleteIndex(null)}
                                className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={deleteEnquiry}
                                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
                            >
                                {deleting ? "Deleting..." : "Delete Enquiry"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
