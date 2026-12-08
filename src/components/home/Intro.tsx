
import { ArrowUpRight, Leaf, Mountain, PawPrint } from "lucide-react";
import Link from "next/link";

const features = [
    {
        icon: PawPrint,
        title: "Untamed Wildlife",
        description: "Experience Africa's incredible wildlife in its natural home.",
    },
    {
        icon: Mountain,
        title: "Remarkable Places",
        description: "Explore iconic landscapes and extraordinary destinations.",
    },
    {
        icon: Leaf,
        title: "Thoughtful Travel",
        description: "Discover meaningful journeys inspired by nature.",
    },
];

export default function Intro() {
    return (
        <section className="section-padding">
            <div className="container-width grid items-center gap-14 lg:grid-cols-2">
                <div className="relative">
                    <div className="image-frame aspect-[5/4] rounded-[5px] bg-[#e8d9be]">
                        <img
                            src="https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=max&w=1200&q=85"
                            alt="African safari wildlife and nature"
                            className="h-full w-full object-contain"
                        />
                    </div>

                    <div className="absolute -bottom-7 -right-3 rounded-sm bg-[var(--primary)] p-6 text-white shadow-xl sm:-right-7 sm:p-8">
                        <p className="font-heading text-4xl">Africa</p>
                        <p className="mt-1 text-xs tracking-[0.2em] text-white/70">
                            CALLING YOU
                        </p>
                    </div>
                </div>

                <div className="lg:pl-5">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#bb8c45]">
                        A JOURNEY BEYOND THE ORDINARY
                    </p>

                    <h2 className="font-heading text-4xl leading-tight sm:text-5xl">
                        More than a safari.
                        <span className="block italic text-[var(--primary)]">
                            A story to remember.
                        </span>
                    </h2>

                    <p className="mt-7 text-base leading-8 text-[var(--muted)]">
                        Africa is not just a destination. It is a feeling. From the
                        endless golden plains to unforgettable wildlife encounters,
                        every journey has a story waiting to unfold.
                    </p>

                    <div className="mt-9 space-y-6">
                        {features.map(({ icon: Icon, title, description }) => (
                            <div key={title} className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-[var(--primary)]">
                                    <Icon size={22} />
                                </div>
                                <div>
                                    <h3 className="font-semibold">{title}</h3>
                                    <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/about"
                        className="mt-9 inline-flex items-center gap-3 border-b border-[var(--accent)] pb-2 text-sm font-bold"
                    >
                        Discover Our Story
                        <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
