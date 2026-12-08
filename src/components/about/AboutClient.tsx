
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Compass,
    Heart,
    ShieldCheck,
    Users,
    Binoculars,
    Globe2,
    Leaf,
    Award
} from "lucide-react";

const values = [
    {
        icon: Heart,
        title: "Personalised Experiences",
        description: "Every journey should feel personal. We aim to create safari experiences around your interests and travel style."
    },
    {
        icon: ShieldCheck,
        title: "Travel With Confidence",
        description: "Thoughtful planning, clear communication and attention to detail help make every journey more comfortable."
    },
    {
        icon: Leaf,
        title: "Respect for Nature",
        description: "We believe in responsible travel that respects wildlife, natural habitats and local communities."
    },
    {
        icon: Users,
        title: "Local Connections",
        description: "Discover destinations through local knowledge, meaningful experiences and a deeper connection with Africa."
    }
];

const reasons = [
    {
        icon: Compass,
        title: "Tailor-made Safaris",
        text: "Flexible safari experiences designed around your preferences, schedule and budget."
    },
    {
        icon: Binoculars,
        title: "Wildlife Experiences",
        text: "Explore iconic landscapes and discover the extraordinary wildlife of Africa."
    },
    {
        icon: ShieldCheck,
        title: "Thoughtful Planning",
        text: "From destination selection to your itinerary, every detail deserves attention."
    },
    {
        icon: Globe2,
        title: "Local Discovery",
        text: "Experience the beauty, culture and natural diversity of East Africa."
    }
];

export default function AboutClient() {
    return (
        <main className="min-h-screen bg-[var(--background)]">

            {/* HERO */}
            <section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#183D32] md:min-h-[590px]">
                <Image
                    src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85"
                    alt="African safari wilderness"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#10291f]/95 via-[#183D32]/75 to-[#183D32]/20" />

                <div className="container-width relative z-10 py-24 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="max-w-3xl"
                    >
                        <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#E8B75B]">
                            OUR STORY · OUR PASSION
                        </p>

                        <h1 className="font-heading text-5xl leading-tight md:text-7xl">
                            More Than A Journey.
                            <span className="block italic text-[#E8B75B]">
                                A Connection With Africa.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
                            Discover the landscapes, wildlife and experiences
                            that make Africa extraordinary. We are here to help
                            you plan a journey worth remembering.
                        </p>

                        <Link
                            href="/packages"
                            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D5A34A] px-7 py-4 text-sm font-bold text-[#183D32] transition hover:bg-[#e6b75f]"
                        >
                            Explore Our Safaris <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* OUR STORY */}
            <section className="container-width grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
                <motion.div
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[var(--secondary)]">
                        <Image
                            src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=85"
                            alt="African wilderness landscape"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <div className="mt-4 flex items-center gap-3 text-sm text-[var(--muted)]">
                        <span className="h-px w-10 bg-[#B8873B]" />
                        Discover the spirit of Africa
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                        WHO WE ARE
                    </p>

                    <h2 className="font-heading mt-4 text-4xl leading-tight md:text-5xl">
                        Every great adventure begins with a story.
                    </h2>

                    <p className="mt-6 text-base leading-8 text-[var(--muted)]">
                        Africa is a world of extraordinary contrasts. From
                        endless savannahs and incredible wildlife to vibrant
                        cultures and peaceful natural landscapes, every
                        destination has a story to tell.
                    </p>

                    <p className="mt-5 text-base leading-8 text-[var(--muted)]">
                        Our aim is to help travellers discover these places
                        through thoughtfully planned safari experiences.
                        Whether you dream of a wildlife adventure, a relaxing
                        escape or a family holiday, we want to help you make
                        the most of your time in Africa.
                    </p>

                    <Link
                        href="/destinations"
                        className="mt-8 inline-flex items-center gap-2 border-b border-[#B8873B] pb-2 text-sm font-bold"
                    >
                        Discover Our Destinations <ArrowRight size={17} />
                    </Link>
                </motion.div>
            </section>

            {/* MISSION & VISION */}
            <section className="bg-[#183D32] py-20 text-white md:py-24">
                <div className="container-width grid gap-12 md:grid-cols-2 md:gap-20">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E8B75B]">
                            OUR PURPOSE
                        </p>
                        <h2 className="font-heading mt-4 text-4xl md:text-5xl">
                            Our Mission
                        </h2>
                        <p className="mt-6 leading-8 text-white/70">
                            To make discovering Africa easier and more
                            meaningful through thoughtfully planned travel
                            experiences, personal attention and a genuine
                            appreciation for nature and local culture.
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E8B75B]">
                            OUR DIRECTION
                        </p>
                        <h2 className="font-heading mt-4 text-4xl md:text-5xl">
                            Our Vision
                        </h2>
                        <p className="mt-6 leading-8 text-white/70">
                            To become a trusted name for memorable African
                            adventures, inspiring travellers to explore
                            responsibly, connect with destinations and create
                            lasting memories.
                        </p>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section className="container-width py-20 md:py-28">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                        WHAT MATTERS TO US
                    </p>
                    <h2 className="font-heading mt-4 text-4xl md:text-5xl">
                        The Values Behind Every Journey
                    </h2>
                    <p className="mt-5 leading-7 text-[var(--muted)]">
                        The principles that guide how we think about travel,
                        experiences and the places we explore.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {values.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7"
                            >
                                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--secondary)] text-[#B8873B]">
                                    <Icon size={23} />
                                </div>
                                <h3 className="font-heading text-xl">{item.title}</h3>
                                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="bg-[var(--surface)] py-20 md:py-28">
                <div className="container-width">
                    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                                THE EXPERIENCE
                            </p>

                            <h2 className="font-heading mt-4 text-4xl leading-tight md:text-5xl">
                                Why Explore Africa With Us?
                            </h2>

                            <p className="mt-6 leading-8 text-[var(--muted)]">
                                A memorable safari is about more than the
                                destination. It is about the experiences,
                                planning and little details that make a journey
                                special.
                            </p>

                            <div className="mt-9 space-y-7">
                                {reasons.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div key={item.title} className="flex gap-4">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-[#B8873B]">
                                                <Icon size={21} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold">{item.title}</h3>
                                                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                                                    {item.text}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--secondary)]">
                                <Image
                                    src="https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1400&q=85"
                                    alt="Safari wildlife experience"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-5 -left-3 rounded-xl bg-[#D5A34A] p-5 text-[#183D32] shadow-xl sm:-left-6 sm:p-7">
                                <Award size={28} />
                                <p className="font-heading mt-3 text-xl">
                                    Made for
                                </p>
                                <p className="text-sm font-semibold">
                                    Memorable Journeys
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="container-width py-20 md:py-28">
                <div className="relative overflow-hidden rounded-3xl bg-[#183D32] px-7 py-16 text-center text-white md:px-16 md:py-20">
                    <div className="absolute inset-0 opacity-15">
                        <Image
                            src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=85"
                            alt=""
                            fill
                            sizes="100vw"
                            className="object-cover"
                        />
                    </div>

                    <div className="relative z-10 mx-auto max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E8B75B]">
                            YOUR ADVENTURE STARTS HERE
                        </p>
                        <h2 className="font-heading mt-5 text-4xl md:text-5xl">
                            Ready to Discover Africa?
                        </h2>
                        <p className="mt-5 leading-8 text-white/70">
                            Explore our destinations and find the safari
                            experience that speaks to you.
                        </p>

                        <div className="mt-9 flex flex-wrap justify-center gap-4">
                            <Link
                                href="/packages"
                                className="rounded-full bg-[#D5A34A] px-7 py-4 text-sm font-bold text-[#183D32] transition hover:bg-[#e6b75f]"
                            >
                                Explore Packages
                            </Link>
                            <Link
                                href="/contact"
                                className="rounded-full border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
