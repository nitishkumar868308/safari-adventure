
import { Star } from "lucide-react";
import { testimonials } from "@/data/safariData";

export default function Testimonials() {
    return (
        <section className="section-padding">
            <div className="container-width">
                <div className="mb-12 text-center">
                    <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#bb8c45]">
                        GUEST STORIES
                    </p>
                    <h2 className="font-heading text-4xl sm:text-5xl">
                        Memories that last forever
                    </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {testimonials.map((item) => (
                        <article
                            key={item.id}
                            className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="flex gap-1 text-[#d9ad64]">
                                {Array.from({ length: item.rating }).map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>

                            <p className="mt-6 font-heading text-xl italic leading-8">
                                "{item.review}"
                            </p>

                            <div className="mt-7 border-t border-[var(--border)] pt-5">
                                <p className="font-semibold">{item.name}</p>
                                <p className="mt-1 text-xs text-[var(--muted)]">
                                    {item.country} · Sample testimonial
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
