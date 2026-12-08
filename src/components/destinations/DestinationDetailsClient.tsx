
"use client";


import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Compass,
    MapPin,
    Camera,
    Binoculars
} from "lucide-react";

import { destinationDetails } from "@/data/destinationDetails";
import { useSafariDestinations } from "@/hooks/useSafariDestinations";
import { useSafariPackages } from "@/hooks/useSafariPackages";



export default function DestinationDetailsClient({ id }: { id: number }) {
    const {
        destinations,
        loading: destinationsLoading,
    } = useSafariDestinations();

    const {
        packages,
        loading: packagesLoading,
    } = useSafariPackages();

    const destination = destinations.find((item) => item.id === id);
    const details = destinationDetails[id];

    const [activeImage, setActiveImage] = useState(0);

    useEffect(() => {
        setActiveImage(0);
    }, [id]);

    if (destinationsLoading || packagesLoading) {
        return (
            <main className="min-h-screen bg-[var(--background)]">
                <div className="container-width space-y-8 py-16">
                    <div className="h-72 animate-pulse rounded-2xl bg-[var(--secondary)]" />
                    <div className="grid gap-8 lg:grid-cols-[1.5fr_0.7fr]">
                        <div className="space-y-5">
                            <div className="h-10 w-64 animate-pulse rounded bg-[var(--secondary)]" />
                            <div className="h-32 animate-pulse rounded bg-[var(--secondary)]" />
                            <div className="h-48 animate-pulse rounded bg-[var(--secondary)]" />
                        </div>
                        <div className="h-64 animate-pulse rounded-2xl bg-[var(--secondary)]" />
                    </div>
                </div>
            </main>
        );
    }

    if (!destination) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[var(--background)] px-5">
                <div className="max-w-md text-center">
                    <Compass
                        size={42}
                        className="mx-auto text-[var(--muted)]"
                    />
                    <h1 className="mt-5 font-heading text-3xl">
                        Destination Not Found
                    </h1>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                        This destination may have been removed or is no longer available.
                    </p>
                    <Link
                        href="/destinations"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-bold text-white"
                    >
                        <ArrowLeft size={17} />
                        All Destinations
                    </Link>
                </div>
            </main>
        );
    }

    const relatedPackages = packages.filter((item) =>
        item.location.toLowerCase().includes(destination.name.toLowerCase())
    );

    const gallery = [
        destination.image,
        ...(details?.gallery || []),
    ].filter((image, index, array) => array.indexOf(image) === index);


    return (
        <main className="min-h-screen bg-[var(--background)]">
            <section className="relative flex min-h-[480px] items-end overflow-hidden bg-[#183D32] md:min-h-[600px]">
                <Image
                    src={gallery[activeImage]}
                    alt={`${destination.name} safari scenery`}
                    fill
                    priority
                    sizes="100vw"
                    className="object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10291f] via-[#10291f]/45 to-black/10" />

                <div className="container-width relative z-10 pb-14 pt-32 text-white md:pb-20">
                    <Link
                        href="/destinations"
                        className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
                    >
                        <ArrowLeft size={17} /> All Destinations
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl"
                    >
                        <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#E8B75B]">
                            <MapPin size={15} /> {destination.country}
                        </p>
                        <h1 className="font-heading text-5xl leading-tight md:text-7xl">
                            {destination.name}
                        </h1>
                        <p className="mt-4 text-lg text-white/85 md:text-xl">

                            {details?.subtitle || `Discover the beauty and wildlife of ${destination.name}.`}

                        </p>
                        <p className="mt-3 max-w-2xl leading-8 text-white/70">
                            {destination.description}
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="container-width grid gap-12 py-16 lg:grid-cols-[1.5fr_0.7fr] lg:py-24">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                        About this destination
                    </p>
                    <h2 className="font-heading mt-3 text-3xl md:text-4xl">
                        Experience {destination.name}
                    </h2>
                    <p className="mt-6 text-base leading-8 text-[var(--muted)]">

                        {details?.overview || destination.description}

                    </p>


                    {(details?.highlights?.length ?? 0) > 0 && (
                        <div className="mt-12">
                            <h3 className="font-heading text-2xl">Destination Highlights</h3>

                            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                {details!.highlights.map((item) => (

                                    <div key={item} className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                                        <CheckCircle2 className="shrink-0 text-[#B8873B]" size={19} />
                                        <span className="text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}



                    {(details?.experiences?.length ?? 0) > 0 && (
                        <div className="mt-12">
                            <h3 className="font-heading text-2xl">Experiences to Enjoy</h3>

                            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                {details!.experiences.map((item) => (

                                    <div key={item} className="flex items-center gap-3 rounded-xl bg-[var(--surface)] p-4">
                                        <Binoculars className="shrink-0 text-[#B8873B]" size={20} />
                                        <span className="text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-12">
                        <div className="mb-6">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                                Photo gallery
                            </p>
                            <h3 className="font-heading mt-2 text-2xl">A glimpse of the wild</h3>
                        </div>

                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[var(--secondary)]">
                            <Image
                                src={gallery[activeImage]}
                                alt={`${destination.name} gallery`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 65vw"
                                className="object-contain"
                            />
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-3">
                            {gallery.map((image, index) => (
                                <button
                                    key={image}
                                    onClick={() => setActiveImage(index)}
                                    aria-label={`View gallery image ${index + 1}`}
                                    className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 bg-[var(--secondary)] ${activeImage === index
                                        ? "border-[#B8873B]"
                                        : "border-transparent"
                                        }`}
                                >
                                    <Image
                                        src={image}
                                        alt={`${destination.name} preview ${index + 1}`}
                                        fill
                                        sizes="(max-width: 640px) 33vw, 20vw"
                                        className="object-contain"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <aside className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 lg:sticky lg:top-28">
                    <div className="flex items-center gap-3">
                        <CalendarDays className="text-[#B8873B]" size={23} />
                        <h3 className="font-heading text-2xl">Best Time to Visit</h3>
                    </div>
                    <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                        
{details?.bestTime || "Contact our team for guidance on the best time to visit this destination."}

                    </p>

                    <div className="my-7 border-t border-[var(--border)]" />

                    <div className="flex items-center gap-3">
                        <Camera className="text-[#B8873B]" size={22} />
                        <h3 className="font-heading text-xl">Plan Your Adventure</h3>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                        Find a safari experience that matches your travel plans.
                        Our team can help you explore the possibilities.
                    </p>

                    <Link
                        href={`/packages?destination=${encodeURIComponent(destination.name)}`}
                        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-4 text-sm font-bold text-white transition hover:opacity-90"
                    >
                        Explore Safari Packages <ArrowRight size={17} />
                    </Link>

                    <Link
                        href="/contact"
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] px-5 py-4 text-sm font-bold transition hover:bg-[var(--background)]"
                    >
                        Enquire About This Destination
                    </Link>
                </aside>
            </section>

            <section className="bg-[var(--surface)] py-16">
                <div className="container-width">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                                Your safari options
                            </p>
                            <h2 className="font-heading mt-3 text-3xl md:text-4xl">
                                Explore Safari Packages
                            </h2>
                        </div>
                        <Link href="/packages" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)]">
                            View All Packages <ArrowRight size={17} />
                        </Link>
                    </div>

                    {relatedPackages.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {relatedPackages.map((pkg) => (
                                <article key={pkg.id} className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)]">
                                    <div className="relative aspect-[4/3] bg-[var(--secondary)]">
                                        <Image
                                            src={pkg.image}
                                            alt={pkg.name}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-contain"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8873B]">
                                            {pkg.duration}
                                        </p>
                                        <h3 className="font-heading mt-2 text-xl">{pkg.name}</h3>
                                        <p className="mt-3 text-sm text-[var(--muted)]">
                                            {pkg.location}
                                        </p>
                                        <div className="mt-5 flex items-center justify-between gap-3">
                                            <p className="text-lg font-bold">
                                                ${pkg.price.toLocaleString("en-US")}
                                                <span className="text-xs font-normal text-[var(--muted)]"> / person</span>
                                            </p>
                                            <Link
                                                href={`/packages/${pkg.id}`}
                                                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-4 py-3 text-xs font-bold text-white"
                                            >
                                                View Details <ArrowRight size={15} />
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-[var(--border)] p-8 text-center">
                            <Compass className="mx-auto mb-3 text-[var(--muted)]" size={30} />
                            <p className="text-sm text-[var(--muted)]">
                                No sample packages are currently linked to this destination.
                            </p>
                            <Link href="/packages" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)]">
                                Browse all packages <ArrowRight size={16} />
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
