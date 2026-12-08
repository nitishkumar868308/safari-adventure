
"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Plus,
    Search,
    MapPin,
    Pencil,
    Trash2,
    X,
    Image as ImageIcon,
    Globe2,
    Compass,
    Loader2,
    AlertTriangle,
} from "lucide-react";

import {
    getStoredDestinations,
    saveStoredDestinations,
    type SafariDestination,
} from "@/lib/destinationStorage";

const validationSchema = Yup.object({
    name: Yup.string().trim().required("Destination name is required"),
    country: Yup.string().trim().required("Country is required"),
    description: Yup.string()
        .trim()
        .min(10, "Description must be at least 10 characters")
        .required("Description is required"),
    image: Yup.string()
        .url("Enter a valid image URL")
        .required("Image URL is required"),
    tours: Yup.number()
        .min(0, "Tour count cannot be negative")
        .required("Tour count is required"),
});

const emptyValues = {
    name: "",
    country: "",
    description: "",
    image: "",
    imagePosition: "center",
    tours: 0,
};

export default function DestinationsClient() {
    const [destinations, setDestinations] = useState<SafariDestination[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [search, setSearch] = useState("");
    const [countryFilter, setCountryFilter] = useState("All");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingDestination, setEditingDestination] =
        useState<SafariDestination | null>(null);
    const [deleteTarget, setDeleteTarget] =
        useState<SafariDestination | null>(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        setDestinations(getStoredDestinations());
        setLoading(false);
    }, []);

    const countries = useMemo(
        () => [
            "All",
            ...Array.from(
                new Set(destinations.map((item) => item.country))
            ).sort(),
        ],
        [destinations]
    );

    const filteredDestinations = useMemo(() => {
        const term = search.toLowerCase().trim();

        return destinations.filter((item) => {
            const matchesSearch =
                `${item.name} ${item.country} ${item.description}`
                    .toLowerCase()
                    .includes(term);

            const matchesCountry =
                countryFilter === "All" ||
                item.country === countryFilter;

            return matchesSearch && matchesCountry;
        });
    }, [destinations, search, countryFilter]);

    const openAddModal = () => {
        setEditingDestination(null);
        setModalOpen(true);
    };

    const openEditModal = (destination: SafariDestination) => {
        setEditingDestination(destination);
        setModalOpen(true);
    };

    const closeModal = () => {
        if (saving) return;
        setModalOpen(false);
        setEditingDestination(null);
    };

    const handleSubmit = async (
        values: typeof emptyValues,
        { resetForm }: { resetForm: () => void }
    ) => {
        setSaving(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 500));

            let updated: SafariDestination[];

            if (editingDestination) {
                updated = destinations.map((item) =>
                    item.id === editingDestination.id
                        ? {
                            ...item,
                            ...values,
                            tours: Number(values.tours),
                        }
                        : item
                );

                toast.success("Destination updated successfully");
            } else {
                const nextId =
                    destinations.length > 0
                        ? Math.max(...destinations.map((item) => item.id)) + 1
                        : 1;

                const newDestination: SafariDestination = {
                    ...values,
                    id: nextId,
                    tours: Number(values.tours),
                };

                updated = [...destinations, newDestination];
                toast.success("Destination added successfully");
            }

            saveStoredDestinations(updated);
            setDestinations(updated);
            resetForm();
            setModalOpen(false);
            setEditingDestination(null);
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!deleteTarget) return;

        setDeleting(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 400));

            const updated = destinations.filter(
                (item) => item.id !== deleteTarget.id
            );

            saveStoredDestinations(updated);
            setDestinations(updated);
            setDeleteTarget(null);
            toast.success("Destination deleted successfully");
        } catch {
            toast.error("Unable to delete destination");
        } finally {
            setDeleting(false);
        }
    };

    const inputClass =
        "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--primary)]";

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="h-10 w-64 animate-pulse rounded-lg bg-[var(--secondary)]" />
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <div
                            key={item}
                            className="h-72 animate-pulse rounded-2xl bg-[var(--secondary)]"
                        />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bb8c45]">
                        CONTENT MANAGEMENT
                    </p>
                    <h1 className="mt-2 font-heading text-3xl sm:text-4xl">
                        Destinations
                    </h1>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                        Manage the safari destinations displayed on your website.
                    </p>
                </div>

                <button
                    onClick={openAddModal}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                >
                    <Plus size={18} />
                    Add Destination
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-[var(--muted)]">
                            Total Destinations
                        </span>
                        <MapPin className="text-[#bb8c45]" size={20} />
                    </div>
                    <p className="mt-3 text-3xl font-semibold">
                        {destinations.length}
                    </p>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-[var(--muted)]">
                            Countries
                        </span>
                        <Globe2 className="text-[#bb8c45]" size={20} />
                    </div>
                    <p className="mt-3 text-3xl font-semibold">
                        {Math.max(countries.length - 1, 0)}
                    </p>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-[var(--muted)]">
                            Total Listed Tours
                        </span>
                        <Compass className="text-[#bb8c45]" size={20} />
                    </div>
                    <p className="mt-3 text-3xl font-semibold">
                        {destinations.reduce(
                            (total, item) => total + Number(item.tours || 0),
                            0
                        )}
                    </p>
                </div>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                    />
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search destination or country..."
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-11 pr-4 text-sm outline-none focus:border-[var(--primary)]"
                    />
                </div>

                <select
                    value={countryFilter}
                    onChange={(event) => setCountryFilter(event.target.value)}
                    className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none"
                >
                    {countries.map((country) => (
                        <option key={country} value={country}>
                            {country === "All" ? "All Countries" : country}
                        </option>
                    ))}
                </select>
            </div>

            {filteredDestinations.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-5 py-16 text-center">
                    <MapPin
                        size={34}
                        className="mx-auto text-[var(--muted)]"
                    />
                    <h2 className="mt-4 font-heading text-2xl">
                        No destinations found
                    </h2>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                        Try another search or add a new destination.
                    </p>
                    <button
                        onClick={openAddModal}
                        className="mt-5 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white"
                    >
                        Add Destination
                    </button>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredDestinations.map((destination) => (
                        <article
                            key={destination.id}
                            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                        >
                            <div className="relative aspect-[16/10] bg-[var(--secondary)]">
                                <Image
                                    src={destination.image}
                                    alt={destination.name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                    className="object-contain"
                                />
                                <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1.5 text-xs font-semibold text-white">
                                    {destination.country}
                                </span>
                            </div>

                            <div className="p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h2 className="font-heading text-2xl">
                                            {destination.name}
                                        </h2>
                                        <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted)]">
                                            <MapPin size={14} />
                                            {destination.country}
                                        </p>
                                    </div>
                                    <span className="shrink-0 rounded-lg bg-[var(--secondary)] px-3 py-2 text-xs font-semibold">
                                        {destination.tours} Tours
                                    </span>
                                </div>

                                <p className="mt-4 line-clamp-2 min-h-10 text-sm leading-6 text-[var(--muted)]">
                                    {destination.description}
                                </p>

                                <div className="mt-5 flex gap-2 border-t border-[var(--border)] pt-4">
                                    <button
                                        onClick={() => openEditModal(destination)}
                                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border)] py-2.5 text-sm font-semibold transition hover:bg-[var(--background)]"
                                    >
                                        <Pencil size={15} />
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => setDeleteTarget(destination)}
                                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/20 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                                    >
                                        <Trash2 size={15} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {modalOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) closeModal();
                    }}
                >
                    <div className="my-auto w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
                        <div className="flex items-center justify-between border-b border-[var(--border)] p-5 sm:p-6">
                            <div>
                                <h2 className="font-heading text-2xl">
                                    {editingDestination
                                        ? "Edit Destination"
                                        : "Add New Destination"}
                                </h2>
                                <p className="mt-1 text-xs text-[var(--muted)]">
                                    Enter the destination information below.
                                </p>
                            </div>

                            <button
                                onClick={closeModal}
                                className="rounded-full p-2 transition hover:bg-[var(--background)]"
                                aria-label="Close modal"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <Formik
                            initialValues={
                                editingDestination
                                    ? {
                                        name: editingDestination.name,
                                        country: editingDestination.country,
                                        description: editingDestination.description,
                                        image: editingDestination.image,
                                        imagePosition:
                                            editingDestination.imagePosition || "center",
                                        tours: editingDestination.tours,
                                    }
                                    : emptyValues
                            }
                            enableReinitialize
                            validationSchema={validationSchema}
                            onSubmit={handleSubmit}
                        >
                            {({ values, isSubmitting }) => (
                                <Form className="space-y-5 p-5 sm:p-6">
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <label className="text-sm font-semibold">
                                                Destination Name *
                                            </label>
                                            <Field
                                                name="name"
                                                placeholder="e.g. Maasai Mara"
                                                className={inputClass}
                                            />
                                            <ErrorMessage
                                                name="name"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-sm font-semibold">
                                                Country *
                                            </label>
                                            <Field
                                                name="country"
                                                placeholder="e.g. Kenya"
                                                className={inputClass}
                                            />
                                            <ErrorMessage
                                                name="country"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-sm font-semibold">
                                                Number of Tours *
                                            </label>
                                            <Field
                                                name="tours"
                                                type="number"
                                                min="0"
                                                className={inputClass}
                                            />
                                            <ErrorMessage
                                                name="tours"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-sm font-semibold">
                                                Image Position
                                            </label>
                                            <Field
                                                name="imagePosition"
                                                placeholder="center"
                                                className={inputClass}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-sm font-semibold">
                                            Description *
                                        </label>
                                        <Field
                                            as="textarea"
                                            name="description"
                                            rows={3}
                                            placeholder="Describe this safari destination..."
                                            className={inputClass}
                                        />
                                        <ErrorMessage
                                            name="description"
                                            component="p"
                                            className="mt-1 text-xs text-red-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-semibold">
                                            Image URL *
                                        </label>
                                        <Field
                                            name="image"
                                            placeholder="https://images.unsplash.com/..."
                                            className={inputClass}
                                        />
                                        <ErrorMessage
                                            name="image"
                                            component="p"
                                            className="mt-1 text-xs text-red-500"
                                        />

                                        {values.image &&
                                            Yup.string()
                                                .url()
                                                .isValidSync(values.image) && (
                                                <div className="relative mt-3 aspect-[16/7] overflow-hidden rounded-xl bg-[var(--secondary)]">
                                                    <Image
                                                        src={values.image}
                                                        alt="Destination preview"
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 600px"
                                                        className="object-contain"
                                                    />
                                                </div>
                                            )}
                                    </div>

                                    <div className="flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:justify-end">
                                        <button
                                            type="button"
                                            onClick={closeModal}
                                            disabled={saving}
                                            className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={saving || isSubmitting}
                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
                                        >
                                            {saving ? (
                                                <>
                                                    <Loader2
                                                        size={16}
                                                        className="animate-spin"
                                                    />
                                                    Saving...
                                                </>
                                            ) : editingDestination ? (
                                                "Save Changes"
                                            ) : (
                                                "Add Destination"
                                            )}
                                        </button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            )}

            {deleteTarget && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                            <AlertTriangle size={23} />
                        </div>

                        <h2 className="mt-5 font-heading text-2xl">
                            Delete Destination?
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                            Are you sure you want to delete{" "}
                            <strong className="text-[var(--foreground)]">
                                {deleteTarget.name}
                            </strong>
                            ? This action cannot be undone.
                        </p>

                        <div className="mt-7 flex gap-3">
                            <button
                                onClick={() => setDeleteTarget(null)}
                                disabled={deleting}
                                className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                disabled={deleting}
                                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
                            >
                                {deleting ? "Deleting..." : "Yes, Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
