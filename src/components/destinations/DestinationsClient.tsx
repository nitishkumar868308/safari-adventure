
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Search, ArrowRight, Compass } from "lucide-react";

import { useSafariDestinations } from "@/hooks/useSafariDestinations";



export default function DestinationsClient() {
    const { destinations, loading } = useSafariDestinations();

    const [search, setSearch] = useState("");
    const [country, setCountry] = useState("All");

    const countries = [
        "All",
        ...Array.from(
            new Set(destinations.map((item) => item.country))
        ).sort(),
    ];

    const filtered = useMemo(() => {
        return destinations.filter((item) => {
            const matchesSearch = `${item.name} ${item.country}`
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCountry =
                country === "All" || item.country === country;

            return matchesSearch && matchesCountry;
        });
    }, [destinations, search, country]);

    if (loading) {
        return (
            <main className="min-h-screen bg-[var(--background)]">
                <section className="container-width py-20">
                    <div className="mb-10 text-center">
                        <div className="mx-auto h-5 w-40 animate-pulse rounded bg-[var(--secondary)]" />
                        <div className="mx-auto mt-5 h-10 w-72 max-w-full animate-pulse rounded bg-[var(--secondary)]" />
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div
                                key={item}
                                className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                            >
                                <div className="aspect-[4/3] animate-pulse bg-[var(--secondary)]" />
                                <div className="space-y-3 p-6">
                                    <div className="h-4 w-24 animate-pulse rounded bg-[var(--secondary)]" />
                                    <div className="h-7 w-40 animate-pulse rounded bg-[var(--secondary)]" />
                                    <div className="h-16 animate-pulse rounded bg-[var(--secondary)]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        );
    }
    return (
        <main className="min-h-screen bg-[var(--background)]">
            <section className="relative overflow-hidden bg-[#183D32] px-5 py-24 text-white md:py-32">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85"
                        alt="African safari landscape"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#10291f]/95 via-[#183D32]/80 to-[#183D32]/40" />

                <div className="container-width relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="max-w-3xl"
                    >
                        <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#E8B75B]">
                            Explore Africa
                        </p>
                        <h1 className="font-heading text-5xl leading-tight md:text-7xl">
                            Discover Our <span className="text-[#E8B75B]">Destinations</span>
                        </h1>
                        <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
                            From iconic wildlife reserves to breathtaking landscapes,
                            discover the places that make an African safari unforgettable.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="container-width py-14 md:py-20">
                <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                            Find your adventure
                        </p>
                        <h2 className="font-heading mt-3 text-3xl md:text-4xl">
                            Explore the wild
                        </h2>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4">
                            <Search size={18} className="text-[var(--muted)]" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search destinations..."
                                className="h-12 w-full bg-transparent text-sm outline-none sm:w-56"
                            />
                        </div>

                        <select
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="h-12 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-sm outline-none"
                        >
                            {countries.map((item) => (
                                <option key={item} value={item}>
                                    {item === "All" ? "All Countries" : item}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <p className="mb-6 text-sm text-[var(--muted)]">
                    Showing {filtered.length} {filtered.length === 1 ? "destination" : "destinations"}
                </p>

                {filtered.length > 0 ? (
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((destination, index) => (
                            <motion.article
                                key={destination.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                            >
                                <Link href={`/destinations/${destination.id}`}>
                                    <div className="relative aspect-[4/3] bg-[var(--secondary)]">
                                        <Image
                                            src={destination.image}
                                            alt={`${destination.name}, ${destination.country}`}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                                        />
                                        <span className="absolute bottom-4 left-4 rounded-full bg-[#183D32]/90 px-4 py-2 text-xs font-semibold text-white">
                                            {destination.tours} Safari Experiences
                                        </span>
                                    </div>
                                </Link>

                                <div className="p-6">
                                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8873B]">
                                        <MapPin size={14} />
                                        {destination.country}
                                    </div>

                                    <h3 className="font-heading text-2xl">
                                        {destination.name}
                                    </h3>

                                    <p className="mt-3 min-h-[72px] text-sm leading-7 text-[var(--muted)]">
                                        {destination.description}
                                    </p>

                                    <Link
                                        href={`/destinations/${destination.id}`}
                                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)] transition-all group-hover:gap-3"
                                    >
                                        Explore Destination <ArrowRight size={17} />
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-[var(--border)] py-20 text-center">
                        <Compass className="mx-auto mb-4 text-[var(--muted)]" size={36} />
                        <h3 className="font-heading text-2xl">No destinations found</h3>
                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Try another search or country.
                        </p>
                        <button
                            onClick={() => {
                                setSearch("");
                                setCountry("All");
                            }}
                            className="mt-5 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </section>
        </main>
    );
}
