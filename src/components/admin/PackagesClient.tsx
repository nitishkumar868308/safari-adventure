
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
    Plus, Search, Edit3, Trash2, X, MapPin,
    Clock3, Star, Eye, ImagePlus, RefreshCw,
} from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    getDefaultPackages,
    getStoredPackages,
    saveStoredPackages,
    type SafariPackage,
} from "@/lib/packageStorage";

const categories = [
    "Wildlife Safari",
    "Luxury Safari",
    "Adventure Safari",
    "Family Safari",
    "Photography Safari",
    "Camping Safari",
];

const validationSchema = Yup.object({
    name: Yup.string().trim().min(3, "Package name is too short").required("Package name is required"),
    location: Yup.string().trim().required("Location is required"),
    duration: Yup.string().trim().required("Duration is required"),
    price: Yup.number().typeError("Enter a valid price").min(1, "Price must be greater than zero").required("Price is required"),
    category: Yup.string().required("Select a category"),
    image: Yup.string().url("Enter a valid image URL").required("Image URL is required"),
    description: Yup.string().trim().max(500, "Maximum 500 characters"),
});

const inputClass =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]";

const initialValues = {
    name: "",
    location: "",
    duration: "",
    price: "",
    category: "Wildlife Safari",
    image: "",
    description: "",
    featured: false,
};

export default function PackagesClient() {
    const [packages, setPackages] = useState<SafariPackage[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<SafariPackage | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [saving, setSaving] = useState(false);
    const [preview, setPreview] = useState<SafariPackage | null>(null);

    useEffect(() => {
        setPackages(getStoredPackages());
        setLoading(false);
    }, []);

    const persist = (updated: SafariPackage[]) => {
        saveStoredPackages(updated);
        setPackages(updated);
    };

    const filteredPackages = useMemo(() => {
        const query = search.toLowerCase().trim();

        return packages.filter((item) => {
            const matchesSearch = [
                item.name,
                item.location,
                item.category,
            ].some((value) => value.toLowerCase().includes(query));

            const matchesCategory =
                categoryFilter === "All" || item.category === categoryFilter;

            return matchesSearch && matchesCategory;
        });
    }, [packages, search, categoryFilter]);

    const openAddModal = () => {
        setEditing(null);
        setModalOpen(true);
    };

    const openEditModal = (item: SafariPackage) => {
        setEditing(item);
        setModalOpen(true);
    };

    const handleSave = async (values: typeof initialValues) => {
        setSaving(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 500));

            if (editing) {
                const updated = packages.map((item) =>
                    item.id === editing.id
                        ? {
                            ...item,
                            ...values,
                            price: Number(values.price),
                            rating: item.rating || 5,
                            reviews: item.reviews || 0,
                            featured: values.featured,
                            tag: values.featured ? (item.tag || "Featured") : undefined,
                        }
                        : item
                );

                persist(updated);
                toast.success("Safari package update ho gaya.");
            } else {
                const newPackage: SafariPackage = {
                    id: Date.now(),
                    name: values.name.trim(),
                    location: values.location.trim(),
                    duration: values.duration.trim(),
                    price: Number(values.price),
                    category: values.category,
                    image: values.image.trim(),
                    imagePosition: "center",
                    description: values.description.trim(),
                    rating: 5,
                    reviews: 0,
                    featured: values.featured,
                    tag: values.featured ? "Featured" : undefined,
                };

                persist([newPackage, ...packages]);
                toast.success("New safari package add ho gaya.");
            }

            setModalOpen(false);
            setEditing(null);
        } catch {
            toast.error("Package save nahi ho paya.");
        } finally {
            setSaving(false);
        }
    };

    const deletePackage = () => {
        if (deleteId === null) return;

        persist(packages.filter((item) => item.id !== deleteId));
        setDeleteId(null);
        toast.success("Package delete kar diya gaya.");
    };

    const resetPackages = () => {
        const defaults = getDefaultPackages();
        persist(defaults);
        toast.success("Default packages restore.");
    };

    const counts = {
        total: packages.length,
        featured: packages.filter((item) => item.featured || item.tag).length,
        categories: new Set(packages.map((item) => item.category)).size,
    };

    return (
        <div className="min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-7">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                            Website Content
                        </p>
                        <h1 className="mt-2 font-heading text-3xl font-semibold sm:text-4xl">
                            Safari Packages
                        </h1>
                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Add, edit and manage your safari experiences.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={resetPackages}
                            className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold hover:bg-[var(--secondary)]"
                        >
                            <RefreshCw size={16} /> Reset
                        </button>
                        <button
                            type="button"
                            onClick={openAddModal}
                            className="flex items-center gap-2 rounded-xl bg-[#183d32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#285847]"
                        >
                            <Plus size={18} /> Add Package
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[
                        { label: "Total Packages", value: counts.total },
                        { label: "Featured Packages", value: counts.featured },
                        { label: "Categories", value: counts.categories },
                    ].map((item) => (
                        <div key={item.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                            <p className="text-sm text-[var(--muted)]">{item.label}</p>
                            <p className="mt-2 text-3xl font-semibold">{loading ? "—" : item.value}</p>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row">
                    <div className="relative flex-1">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search packages..."
                            className={`${inputClass} pl-11`}
                        />
                    </div>

                    <select
                        value={categoryFilter}
                        onChange={(event) => setCategoryFilter(event.target.value)}
                        className={`${inputClass} sm:max-w-xs`}
                    >
                        <option value="All">All Categories</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="h-80 animate-pulse rounded-2xl bg-[var(--secondary)]" />
                        ))}
                    </div>
                ) : filteredPackages.length === 0 ? (
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-16 text-center">
                        <p className="font-semibold">No packages found</p>
                        <p className="mt-2 text-sm text-[var(--muted)]">Search ya category filter change karke dekhein.</p>
                    </div>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {filteredPackages.map((item) => (
                            <div key={item.id} className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                                <div className="relative aspect-[16/10] bg-[var(--secondary)]">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                        className="object-contain"
                                    />
                                    {(item.featured || item.tag) && (
                                        <span className="absolute left-3 top-3 rounded-full bg-[#d5a34a] px-3 py-1 text-xs font-bold text-[#183d32]">
                                            Featured
                                        </span>
                                    )}
                                </div>

                                <div className="space-y-4 p-5">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{item.category}</p>
                                        <h3 className="mt-2 text-xl font-semibold">{item.name}</h3>
                                    </div>

                                    <div className="flex flex-wrap gap-4 text-xs text-[var(--muted)]">
                                        <span className="flex items-center gap-1"><MapPin size={14} /> {item.location}</span>
                                        <span className="flex items-center gap-1"><Clock3 size={14} /> {item.duration}</span>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
                                        <div>
                                            <p className="text-xs text-[var(--muted)]">Starting from</p>
                                            <p className="mt-1 text-xl font-bold">${item.price.toLocaleString("en-US")}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button type="button" onClick={() => setPreview(item)} className="rounded-lg border border-[var(--border)] p-2 hover:bg-[var(--secondary)]" title="Preview">
                                                <Eye size={17} />
                                            </button>
                                            <button type="button" onClick={() => openEditModal(item)} className="rounded-lg border border-[var(--border)] p-2 hover:bg-[var(--secondary)]" title="Edit">
                                                <Edit3 size={17} />
                                            </button>
                                            <button type="button" onClick={() => setDeleteId(item.id)} className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950" title="Delete">
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
                    <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[var(--surface)] shadow-2xl">
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] p-5">
                            <div>
                                <h2 className="text-xl font-semibold">{editing ? "Edit Safari Package" : "Add New Package"}</h2>
                                <p className="mt-1 text-xs text-[var(--muted)]">Package details fill karein.</p>
                            </div>
                            <button type="button" onClick={() => setModalOpen(false)} className="rounded-full p-2 hover:bg-[var(--secondary)]">
                                <X size={20} />
                            </button>
                        </div>

                        <Formik
                            initialValues={editing ? {
                                name: editing.name,
                                location: editing.location,
                                duration: editing.duration,
                                price: String(editing.price),
                                category: editing.category,
                                image: editing.image,
                                description: editing.description || "",
                                featured: Boolean(editing.featured || editing.tag),
                            } : initialValues}
                            enableReinitialize
                            validationSchema={validationSchema}
                            onSubmit={handleSave}
                        >
                            {({ values, setFieldValue, isSubmitting }) => (
                                <Form className="space-y-5 p-5 sm:p-7">
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        {[
                                            { name: "name", label: "Package Name", placeholder: "e.g. Maasai Mara Adventure" },
                                            { name: "location", label: "Location", placeholder: "e.g. Maasai Mara, Kenya" },
                                            { name: "duration", label: "Duration", placeholder: "e.g. 5 Days / 4 Nights" },
                                            { name: "price", label: "Price (USD)", placeholder: "e.g. 1850" },
                                        ].map((field) => (
                                            <div key={field.name}>
                                                <label className="mb-2 block text-sm font-semibold">{field.label}</label>
                                                <Field name={field.name} placeholder={field.placeholder} className={inputClass} />
                                                <ErrorMessage name={field.name} component="p" className="mt-1 text-xs text-red-500" />
                                            </div>
                                        ))}

                                        <div>
                                            <label className="mb-2 block text-sm font-semibold">Category</label>
                                            <Field as="select" name="category" className={inputClass}>
                                                {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                                            </Field>
                                            <ErrorMessage name="category" component="p" className="mt-1 text-xs text-red-500" />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-semibold">Image URL</label>
                                            <Field name="image" placeholder="https://images.unsplash.com/..." className={inputClass} />
                                            <ErrorMessage name="image" component="p" className="mt-1 text-xs text-red-500" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold">Description</label>
                                        <Field as="textarea" name="description" rows={3} placeholder="Describe this safari experience..." className={inputClass} />
                                        <ErrorMessage name="description" component="p" className="mt-1 text-xs text-red-500" />
                                    </div>

                                    <label className="flex items-center gap-3 rounded-xl border border-[var(--border)] p-4">
                                        <Field type="checkbox" name="featured" className="h-4 w-4 accent-[#183d32]" />
                                        <span>
                                            <span className="block text-sm font-semibold">Featured Package</span>
                                            <span className="mt-1 block text-xs text-[var(--muted)]">Highlight this package on the website.</span>
                                        </span>
                                    </label>

                                    {values.image && (
                                        <div className="relative aspect-video overflow-hidden rounded-xl bg-[var(--secondary)]">
                                            <Image
                                                src={values.image}
                                                alt="Package image preview"
                                                fill
                                                sizes="(max-width: 768px) 100vw, 600px"
                                                className="object-contain"
                                            />
                                        </div>
                                    )}

                                    <div className="flex gap-3 border-t border-[var(--border)] pt-5">
                                        <button type="button" onClick={() => setModalOpen(false)} className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold">
                                            Cancel
                                        </button>
                                        <button type="submit" disabled={saving || isSubmitting} className="flex-1 rounded-xl bg-[#183d32] px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">
                                            {saving ? "Saving..." : editing ? "Update Package" : "Create Package"}
                                        </button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            )}

            {deleteId !== null && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-md rounded-3xl bg-[var(--surface)] p-6 shadow-2xl">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950">
                            <Trash2 size={22} />
                        </div>
                        <h3 className="mt-5 text-xl font-semibold">Delete this package?</h3>
                        <p className="mt-2 text-sm text-[var(--muted)]">Yeh package is browser ke LocalStorage se permanently remove ho jayega.</p>
                        <div className="mt-7 flex gap-3">
                            <button type="button" onClick={() => setDeleteId(null)} className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold">Cancel</button>
                            <button type="button" onClick={deletePackage} className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white">Delete Package</button>
                        </div>
                    </div>
                </div>
            )}

            {preview && (
                <div className="fixed inset-0 z-[105] flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-[var(--surface)] shadow-2xl">
                        <div className="flex items-center justify-between p-5">
                            <h2 className="font-semibold">Package Preview</h2>
                            <button type="button" onClick={() => setPreview(null)} className="rounded-full p-2 hover:bg-[var(--secondary)]"><X size={20} /></button>
                        </div>
                        <div className="relative aspect-video bg-[var(--secondary)]">
                            <Image src={preview.image} alt={preview.name} fill sizes="(max-width: 768px) 100vw, 500px" className="object-contain" />
                        </div>
                        <div className="space-y-3 p-5">
                            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{preview.category}</p>
                            <h3 className="font-heading text-2xl">{preview.name}</h3>
                            <p className="text-sm text-[var(--muted)]">{preview.description || "No description added."}</p>
                            <p className="font-bold">${preview.price.toLocaleString("en-US")}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
