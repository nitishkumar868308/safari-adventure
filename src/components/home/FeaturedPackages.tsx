
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, Star } from "lucide-react";
import { useSafariPackages } from "@/hooks/useSafariPackages";

export default function FeaturedPackages() {
    const { packages, loading } = useSafariPackages();

    const featuredPackages = packages.filter(
        (item) => item.featured || item.tag
    );

    return (
        <section className="section-padding">
            <div className="container-width">
                <div className="mb-12 text-center">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#bb8c45]">
                        CURATED EXPERIENCES
                    </p>
                    <h2 className="font-heading text-4xl sm:text-5xl">
                        Journeys worth taking
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
                        Carefully curated safari experiences for unforgettable
                        moments in the heart of Africa.
                    </p>
                </div>

                {loading ? (
                    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-[440px] animate-pulse rounded-2xl bg-[var(--secondary)]"
                            />
                        ))}
                    </div>
                ) : featuredPackages.length === 0 ? (
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-16 text-center">
                        <h3 className="font-heading text-2xl">
                            New adventures coming soon
                        </h3>
                        <p className="mt-3 text-sm text-[var(--muted)]">
                            Our featured safari experiences will appear here.
                        </p>
                        <Link
                            href="/packages"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white"
                        >
                            Explore All Safaris <ArrowRight size={16} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {featuredPackages.map((pkg) => (
                            <article
                                key={pkg.id}
                                className="group overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                            >
                                <div className="image-frame relative aspect-[4/3] bg-[var(--secondary)]">
                                    <Image
                                        src={pkg.image}
                                        alt={`${pkg.name} - ${pkg.location}`}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        style={{
                                            objectPosition: pkg.imagePosition || "center",
                                        }}
                                        className="object-contain transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {(pkg.featured || pkg.tag) && (
                                        <span className="absolute left-4 top-4 rounded-full bg-[#d9ad64] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#183d32]">
                                            {pkg.tag || "Featured"}
                                        </span>
                                    )}
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs text-[var(--muted)]">
                                            {pkg.category}
                                        </span>

                                        <span className="flex items-center gap-1 text-xs font-bold">
                                            <Star
                                                size={14}
                                                className="fill-[#d9ad64] text-[#d9ad64]"
                                            />
                                            {pkg.rating}
                                            <span className="font-normal text-[var(--muted)]">
                                                ({pkg.reviews})
                                            </span>
                                        </span>
                                    </div>

                                    <h3 className="mt-4 font-heading text-2xl">
                                        {pkg.name}
                                    </h3>

                                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-[var(--muted)]">
                                        <span className="flex items-center gap-1">
                                            <MapPin size={14} />
                                            {pkg.location}
                                        </span>

                                        <span className="flex items-center gap-1">
                                            <Clock3 size={14} />
                                            {pkg.duration}
                                        </span>
                                    </div>

                                    <div className="mt-6 flex items-end justify-between border-t border-[var(--border)] pt-5">
                                        <div>
                                            <p className="text-xs text-[var(--muted)]">
                                                Starting from
                                            </p>
                                            <p className="mt-1 font-heading text-2xl">
                                                ${pkg.price.toLocaleString("en-US")}
                                            </p>
                                            <p className="text-[10px] text-[var(--muted)]">
                                                Per person · Demo price
                                            </p>
                                        </div>

                                        <Link
                                            href={`/packages/${pkg.id}`}
                                            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary)] text-white transition-transform group-hover:rotate-[-45deg]"
                                            aria-label={`View ${pkg.name}`}
                                        >
                                            <ArrowRight size={19} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
