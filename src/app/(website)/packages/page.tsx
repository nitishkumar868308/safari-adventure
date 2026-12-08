"use client";
import Image from "next/image";
import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
    Search,
    SlidersHorizontal,
    Star,
    MapPin,
    Clock3,
    ArrowRight,
    X
} from "lucide-react";
import { useSafariPackages } from "@/hooks/useSafariPackages";
import { AnimatePresence, motion } from "framer-motion";

const categories = [
    "All",
    "Wildlife Safari",
    "Luxury Safari",
    "Adventure Safari",
];

function PackagesContent() {
    const params = useSearchParams();

    const { packages, loading } = useSafariPackages();

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState(
        params.get("category") || "All"
    );
    const [sort, setSort] = useState("recommended");
    const [maxPrice, setMaxPrice] = useState(5000);
    const [showFilters, setShowFilters] = useState(false);

    const destination = params.get("destination") || "";
    const guests = params.get("guests") || "2";

    const filteredPackages = useMemo(() => {

        let result = packages.filter((pkg) => {

            const matchesSearch =
                `${pkg.name} ${pkg.location}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || pkg.category === category;

            const matchesDestination =
                !destination ||
                pkg.location.toLowerCase().includes(destination.toLowerCase());

            const matchesPrice = pkg.price <= maxPrice;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesDestination &&
                matchesPrice
            );
        });

        if (sort === "price-low") {
            result = [...result].sort((a, b) => a.price - b.price);
        } else if (sort === "price-high") {
            result = [...result].sort((a, b) => b.price - a.price);
        } else if (sort === "rating") {
            result = [...result].sort((a, b) => b.rating - a.rating);
        }

        return result;

    }, [packages, search, category, destination, maxPrice, sort]);


    const clearFilters = () => {
        setSearch("");
        setCategory("All");
        setMaxPrice(5000);
        setSort("recommended");
    };

    return (
        <div className="min-h-screen bg-[var(--background)]">
            {/* <section className="bg-[#183d32] py-20 text-center text-white">
                <div className="container-width">
                    <p className="text-xs font-bold tracking-[0.3em] text-[#e7bd73]">
                        DISCOVER YOUR NEXT ADVENTURE
                    </p>
                    <h1 className="mt-5 font-heading text-5xl md:text-6xl">
                        Explore Our Safaris
                    </h1>
                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">
                        Discover carefully curated African safari experiences
                        designed to make every moment unforgettable.
                    </p>
                </div>
            </section> */}


            <section className="container-width py-14">
                {/* Section Heading */}
                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div>
                        <h2 className="font-heading text-3xl">
                            Find your perfect safari
                        </h2>
                        <p className="mt-2 text-sm text-[var(--muted)]">
                            {filteredPackages.length} experiences found ·
                            {` ${guests} travellers selected`}
                        </p>
                    </div>

                    {/* Mobile Filter Button */}
                    <button
                        type="button"
                        onClick={() => setShowFilters(true)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold md:hidden"
                    >
                        <SlidersHorizontal size={17} />
                        Filters
                    </button>
                </div>

                <div className="grid items-start gap-8 md:grid-cols-[250px_1fr]">

                    {/* Desktop Filters */}
                    <aside className="sticky top-24 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:block">

                        <div className="mb-6 flex items-center justify-between">
                            <h3 className="font-semibold">Filters</h3>

                            <button
                                type="button"
                                onClick={clearFilters}
                                className="text-xs font-semibold text-[#bb8c45]"
                            >
                                Clear all
                            </button>
                        </div>

                        {/* Safari Category */}
                        <div className="border-b border-[var(--border)] pb-6">
                            <h4 className="mb-4 text-sm font-semibold">
                                Safari Category
                            </h4>

                            <div className="space-y-3">
                                {categories.map((item) => (
                                    <label
                                        key={item}
                                        className="flex cursor-pointer items-center gap-3 text-sm"
                                    >
                                        <input
                                            type="radio"
                                            name="desktop-category"
                                            checked={category === item}
                                            onChange={() => setCategory(item)}
                                            className="accent-[#183d32]"
                                        />
                                        {item}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="border-b border-[var(--border)] py-6">
                            <h4 className="mb-4 text-sm font-semibold">
                                Maximum Price: ${maxPrice.toLocaleString()}
                            </h4>

                            <input
                                type="range"
                                min="500"
                                max="5000"
                                step="100"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                                className="w-full accent-[#183d32]"
                            />

                            <div className="mt-2 flex justify-between text-xs text-[var(--muted)]">
                                <span>$500</span>
                                <span>$5,000</span>
                            </div>
                        </div>

                        {/* Sort By */}
                        <div className="pt-6">
                            <h4 className="mb-4 text-sm font-semibold">
                                Sort By
                            </h4>

                            <div className="space-y-3">
                                {[
                                    { value: "recommended", label: "Recommended" },
                                    { value: "price-low", label: "Price: Low to High" },
                                    { value: "price-high", label: "Price: High to Low" },
                                    { value: "rating", label: "Highest Rated" },
                                ].map((item) => (
                                    <label
                                        key={item.value}
                                        className="flex cursor-pointer items-center gap-3 text-sm"
                                    >
                                        <input
                                            type="radio"
                                            name="desktop-sort"
                                            value={item.value}
                                            checked={sort === item.value}
                                            onChange={(e) => setSort(e.target.value)}
                                            className="accent-[#183d32]"
                                        />
                                        {item.label}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Mobile Bottom Filter Sheet */}
                    <AnimatePresence>
                        {showFilters && (
                            <div className="md:hidden">
                                {/* Overlay */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setShowFilters(false)}
                                    className="fixed inset-0 z-[100] bg-black/60"
                                />

                                {/* Bottom Sheet */}
                                <motion.div
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    exit={{ y: "100%" }}
                                    transition={{
                                        type: "spring",
                                        damping: 28,
                                        stiffness: 250,
                                    }}
                                    className="fixed inset-x-0 bottom-0 z-[101] max-h-[85dvh] overflow-y-auto rounded-t-3xl border-t border-[var(--border)] bg-[var(--surface)] p-6 pb-8 shadow-2xl"
                                >
                                    <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-[var(--muted)]/40" />

                                    <div className="mb-6 flex items-center justify-between">
                                        <div>
                                            <h3 className="font-heading text-2xl">
                                                Filters & Sort
                                            </h3>
                                            <p className="mt-1 text-xs text-[var(--muted)]">
                                                Customize your safari experience
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setShowFilters(false)}
                                            className="rounded-full p-2 hover:bg-[var(--secondary)]"
                                            aria-label="Close filters"
                                        >
                                            <X size={21} />
                                        </button>
                                    </div>

                                    {/* Mobile Category */}
                                    <div className="border-b border-[var(--border)] pb-6">
                                        <h4 className="mb-4 text-sm font-semibold">
                                            Safari Category
                                        </h4>

                                        <div className="space-y-4">
                                            {categories.map((item) => (
                                                <label
                                                    key={item}
                                                    className="flex cursor-pointer items-center gap-3 text-sm"
                                                >
                                                    <input
                                                        type="radio"
                                                        name="mobile-category"
                                                        checked={category === item}
                                                        onChange={() => setCategory(item)}
                                                        className="accent-[#183d32]"
                                                    />
                                                    {item}
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Mobile Price */}
                                    <div className="border-b border-[var(--border)] py-6">
                                        <h4 className="mb-4 text-sm font-semibold">
                                            Maximum Price: ${maxPrice.toLocaleString()}
                                        </h4>

                                        <input
                                            type="range"
                                            min="500"
                                            max="5000"
                                            step="100"
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(Number(e.target.value))}
                                            className="w-full accent-[#183d32]"
                                        />

                                        <div className="mt-2 flex justify-between text-xs text-[var(--muted)]">
                                            <span>$500</span>
                                            <span>$5,000</span>
                                        </div>
                                    </div>

                                    {/* Mobile Sort */}
                                    <div className="pt-6">
                                        <h4 className="mb-4 text-sm font-semibold">
                                            Sort By
                                        </h4>

                                        <div className="space-y-4">
                                            {[
                                                { value: "recommended", label: "Recommended" },
                                                { value: "price-low", label: "Price: Low to High" },
                                                { value: "price-high", label: "Price: High to Low" },
                                                { value: "rating", label: "Highest Rated" },
                                            ].map((item) => (
                                                <label
                                                    key={item.value}
                                                    className="flex cursor-pointer items-center gap-3 text-sm"
                                                >
                                                    <input
                                                        type="radio"
                                                        name="mobile-sort"
                                                        value={item.value}
                                                        checked={sort === item.value}
                                                        onChange={(e) => setSort(e.target.value)}
                                                        className="accent-[#183d32]"
                                                    />
                                                    {item.label}
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Mobile Actions */}
                                    <div className="mt-8 flex gap-3">
                                        <button
                                            type="button"
                                            onClick={clearFilters}
                                            className="flex-1 rounded-xl border border-[var(--border)] py-3 text-sm font-semibold"
                                        >
                                            Clear all
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setShowFilters(false)}
                                            className="flex-1 rounded-xl bg-[#183D32] py-3 text-sm font-semibold !text-white"
                                        >
                                            Show {filteredPackages.length} Safaris
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        )}
                    </AnimatePresence>

                    {/* Packages Content */}
                    <div>
                        {/* Search Only */}
                        <div className="mb-7">
                            <div className="relative">
                                <Search
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                                />

                                <input
                                    type="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search safari or destination..."
                                    className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-11 pr-4 text-sm outline-none focus:border-[#bb8c45]"
                                />
                            </div>
                        </div>

                        {/* Loading Skeleton */}
                        {loading ? (
                            <div className="grid gap-6 sm:grid-cols-2">
                                {[1, 2, 3, 4].map((item) => (
                                    <div
                                        key={item}
                                        className="h-[420px] animate-pulse rounded-2xl bg-[var(--secondary)]"
                                    />
                                ))}
                            </div>
                        ) : (
                            <>
                                {/* Safari Cards */}
                                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
                                    {filteredPackages.map((pkg) => (
                                        <article
                                            key={pkg.id}
                                            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all hover:-translate-y-1 hover:shadow-xl"
                                        >
                                            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--secondary)]">
                                                <Image
                                                    src={pkg.image}
                                                    alt={pkg.name}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                    style={{
                                                        objectPosition: pkg.imagePosition || "center",
                                                    }}
                                                    className="object-contain transition-transform duration-700 hover:scale-105"
                                                />

                                                {(pkg.tag || pkg.featured) && (
                                                    <span className="absolute left-4 top-4 rounded-full bg-[#d9ad64] px-4 py-2 text-xs font-bold text-[#183d32]">
                                                        {pkg.tag || "Featured"}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="p-5">
                                                <div className="flex justify-between gap-3">
                                                    <span className="text-xs text-[var(--muted)]">
                                                        {pkg.category}
                                                    </span>

                                                    <span className="flex items-center gap-1 text-xs font-semibold">
                                                        <Star
                                                            size={14}
                                                            className="fill-[#d9ad64] text-[#d9ad64]"
                                                        />
                                                        {pkg.rating}
                                                    </span>
                                                </div>

                                                <h3 className="mt-3 font-heading text-2xl">
                                                    {pkg.name}
                                                </h3>

                                                <div className="mt-4 space-y-2 text-xs text-[var(--muted)]">
                                                    <p className="flex items-center gap-2">
                                                        <MapPin size={15} />
                                                        {pkg.location}
                                                    </p>

                                                    <p className="flex items-center gap-2">
                                                        <Clock3 size={15} />
                                                        {pkg.duration}
                                                    </p>
                                                </div>

                                                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-5">
                                                    <div>
                                                        <p className="text-xs text-[var(--muted)]">
                                                            Starting from
                                                        </p>

                                                        <p className="font-heading text-2xl">
                                                            ${pkg.price.toLocaleString("en-US")}
                                                        </p>
                                                    </div>

                                                    <Link
                                                        href={`/packages/${pkg.id}`}
                                                        className="flex items-center gap-2 rounded-full bg-[#183D32] px-5 py-3 text-xs font-semibold !text-white"
                                                    >
                                                        Explore <ArrowRight size={15} />
                                                    </Link>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>

                                {/* Empty State */}
                                {filteredPackages.length === 0 && (
                                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-20 text-center">
                                        <Search
                                            size={35}
                                            className="mx-auto text-[var(--muted)]"
                                        />

                                        <h3 className="mt-5 font-heading text-2xl">
                                            No safaris found
                                        </h3>

                                        <p className="mt-2 text-sm text-[var(--muted)]">
                                            Try changing your search or filters.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={clearFilters}
                                            className="mt-5 rounded-full bg-[#183D32] px-6 py-3 text-sm font-semibold !text-white"
                                        >
                                            Clear Filters
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </section>

        </div>
    );
}

export default function PackagesPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--primary)]" />
                </div>
            }
        >
            <PackagesContent />
        </Suspense>
    );
}
