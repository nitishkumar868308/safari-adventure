"use client";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import { useSafariDestinations } from "@/hooks/useSafariDestinations";

import Image from "next/image";


export default function Destinations() {
    const { destinations, loading } = useSafariDestinations();

    if (loading) {
        return (
            <section className="section-padding">
                <div className="container-width">
                    <div className="mb-12 text-center">
                        <div className="mx-auto h-4 w-40 animate-pulse rounded bg-[var(--secondary)]" />
                        <div className="mx-auto mt-5 h-10 w-72 max-w-full animate-pulse rounded bg-[var(--secondary)]" />
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="aspect-[4/5] animate-pulse rounded-2xl bg-[var(--secondary)]"
                            />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="section-padding bg-[var(--surface)]">
            <div className="container-width">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#bb8c45]">
                            EXPLORE AFRICA
                        </p>
                        <h2 className="font-heading text-4xl sm:text-5xl">
                            Places that take
                            <span className="italic text-[var(--primary)]"> your breath away.</span>
                        </h2>
                    </div>

                    <Link
                        href="/destinations"
                        className="flex items-center gap-2 text-sm font-bold"
                    >
                        View All Destinations <ArrowUpRight size={17} />
                    </Link>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {destinations.map((destination) => (
                        <Link
                            href={`/destinations/${destination.id}`}
                            key={destination.id}
                            className="group"
                        >
                            <div className="image-frame relative aspect-[4/5] rounded-sm bg-[var(--secondary)]">
                                <Image
                                    src={destination.image}
                                    alt={`${destination.name} safari in ${destination.country}`}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    style={{ objectPosition: destination.imagePosition }}
                                    className="object-contain transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                                <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                                    <div className="mb-2 flex items-center gap-1 text-xs text-white/80">
                                        <MapPin size={13} />
                                        {destination.country}
                                    </div>

                                    <h3 className="font-heading text-2xl">
                                        {destination.name}
                                    </h3>

                                    <p className="mt-2 text-xs text-white/75">
                                        {destination.tours} experiences
                                    </p>
                                </div>
                            </div>

                            <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                                {destination.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
