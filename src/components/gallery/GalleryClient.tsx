
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    Camera,
    ChevronLeft,
    ChevronRight,
    X,
    MapPin,
    Images
} from "lucide-react";

import {
    galleryImages,
    type GalleryCategory
} from "@/data/galleryData";

const categories: GalleryCategory[] = [
    "All",
    "Wildlife",
    "Landscapes",
    "Safari",
    "Elephants",
    "Big Cats",
    "Birds"
];

export default function GalleryClient() {
    const [category, setCategory] = useState<GalleryCategory>("All");
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const filteredImages = useMemo(() => {
        if (category === "All") return galleryImages;

        return galleryImages.filter(
            (image) => image.category === category
        );
    }, [category]);

    const activeImage =
        activeIndex !== null ? filteredImages[activeIndex] : null;

    const closeLightbox = useCallback(() => {
        setActiveIndex(null);
    }, []);

    const showNext = useCallback(() => {
        setActiveIndex((current) => {
            if (current === null) return null;
            return (current + 1) % filteredImages.length;
        });
    }, [filteredImages.length]);

    const showPrevious = useCallback(() => {
        setActiveIndex((current) => {
            if (current === null) return null;
            return (current - 1 + filteredImages.length) % filteredImages.length;
        });
    }, [filteredImages.length]);

    useEffect(() => {
        if (activeIndex === null) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") closeLightbox();
            if (event.key === "ArrowRight") showNext();
            if (event.key === "ArrowLeft") showPrevious();
        };

        window.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [activeIndex, closeLightbox, showNext, showPrevious]);

    return (
        <main className="min-h-screen bg-[var(--background)]">

            {/* HERO */}
            <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#183D32] md:min-h-[520px]">
                <Image
                    src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1900&q=85"
                    alt="African safari gallery"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#10291f]/95 via-[#183D32]/75 to-[#183D32]/25" />

                <div className="container-width relative z-10 py-24 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="max-w-3xl"
                    >
                        <div className="mb-5 flex items-center gap-3 text-[#E8B75B]">
                            <Camera size={20} />
                            <span className="text-xs font-bold uppercase tracking-[0.3em]">
                                MOMENTS FROM AFRICA
                            </span>
                        </div>

                        <h1 className="font-heading text-5xl leading-tight md:text-7xl">
                            The Beauty of
                            <span className="block italic text-[#E8B75B]">
                                The Wild.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl leading-8 text-white/75 md:text-lg">
                            Explore the incredible landscapes, wildlife
                            encounters and unforgettable safari moments
                            that make Africa so extraordinary.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* GALLERY */}
            <section className="container-width py-16 md:py-24">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                            OUR PHOTO COLLECTION
                        </p>
                        <h2 className="font-heading mt-3 text-3xl md:text-4xl">
                            Stories Through Our Lens
                        </h2>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                        <Images size={18} />
                        {filteredImages.length} Photos
                    </div>
                </div>

                {/* FILTERS */}
                <div className="mb-10 flex gap-2 overflow-x-auto pb-3">
                    {categories.map((item) => (
                        <button
                            key={item}
                            onClick={() => {
                                setCategory(item);
                                setActiveIndex(null);
                            }}
                            className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold transition ${category === item
                                    ? "border-[#183D32] bg-[#183D32] text-white"
                                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[#B8873B]"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* IMAGE GRID */}
                <motion.div
                    layout
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredImages.map((item, index) => (
                            <motion.button
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.35 }}
                                onClick={() => setActiveIndex(index)}
                                className="group relative block w-full overflow-hidden rounded-2xl bg-[var(--secondary)] text-left"
                            >
                                <div className="relative aspect-[4/3]">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90" />

                                    <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                                        <span className="rounded-full bg-[#D5A34A] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#183D32]">
                                            {item.category}
                                        </span>

                                        <h3 className="font-heading mt-3 text-2xl">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 flex items-center gap-2 text-xs text-white/75">
                                            <MapPin size={13} />
                                            {item.location}
                                        </p>
                                    </div>

                                    <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                                        <Camera size={18} />
                                    </div>
                                </div>
                            </motion.button>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredImages.length === 0 && (
                    <div className="py-20 text-center text-[var(--muted)]">
                        No images found in this category.
                    </div>
                )}
            </section>

            {/* CTA */}
            <section className="bg-[#183D32] py-20 text-center text-white">
                <div className="container-width">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E8B75B]">
                        CREATE YOUR OWN STORY
                    </p>
                    <h2 className="font-heading mx-auto mt-4 max-w-2xl text-4xl md:text-5xl">
                        Your African Adventure Is Waiting
                    </h2>
                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">
                        Experience these incredible landscapes and wildlife
                        moments for yourself.
                    </p>

                    <Link
                        href="/packages"
                        className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D5A34A] px-7 py-4 text-sm font-bold text-[#183D32]"
                    >
                        Explore Safari Packages <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* LIGHTBOX */}
            <AnimatePresence>
                {activeImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeLightbox}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
                    >
                        <button
                            type="button"
                            onClick={closeLightbox}
                            aria-label="Close gallery"
                            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                        >
                            <X size={23} />
                        </button>

                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                showPrevious();
                            }}
                            aria-label="Previous image"
                            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-8"
                        >
                            <ChevronLeft size={26} />
                        </button>

                        <motion.div
                            key={activeImage.id}
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.97 }}
                            onClick={(event) => event.stopPropagation()}
                            className="relative flex h-[75vh] w-full max-w-5xl flex-col"
                        >
                            <div className="relative min-h-0 flex-1">
                                <Image
                                    src={activeImage.image}
                                    alt={activeImage.title}
                                    fill
                                    sizes="100vw"
                                    className="object-contain"
                                />
                            </div>

                            <div className="flex items-center justify-between gap-4 py-5 text-white">
                                <div>
                                    <h3 className="font-heading text-xl">
                                        {activeImage.title}
                                    </h3>
                                    <p className="mt-1 text-sm text-white/60">
                                        {activeImage.location} · {activeImage.category}
                                    </p>
                                </div>

                                <span className="shrink-0 text-sm text-white/60">
                                    {activeIndex! + 1} / {filteredImages.length}
                                </span>
                            </div>
                        </motion.div>

                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                showNext();
                            }}
                            aria-label="Next image"
                            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-8"
                        >
                            <ChevronRight size={26} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
