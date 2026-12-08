
"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    Search,
    ChevronDown,
    Compass,
    CalendarDays,
    CreditCard,
    Plane,
    ShieldCheck,
    MessageCircle,
} from "lucide-react";

const categories = [
    "All Questions",
    "Safari Packages",
    "Booking",
    "Payments",
    "Travel Information",
];

const faqs = [
    {
        category: "Safari Packages",
        question: "What types of safari experiences do you offer?",
        answer: "Our sample safari collection includes wildlife safaris, luxury experiences, family adventures and multi-day journeys across popular destinations in Kenya and Tanzania. Actual availability and inclusions should be confirmed before booking.",
    },
    {
        category: "Safari Packages",
        question: "Can I customise my safari itinerary?",
        answer: "Yes, you can share your preferred destinations, travel dates, group size and interests through our enquiry form. Custom itineraries are subject to availability and confirmation.",
    },
    {
        category: "Safari Packages",
        question: "Are safari packages suitable for families?",
        answer: "Many safari experiences can be planned for families. Age restrictions, accommodation suitability and activity requirements vary, so please share children's ages when making an enquiry.",
    },
    {
        category: "Booking",
        question: "How can I book a safari?",
        answer: "Browse the safari packages, select your preferred experience and submit the booking enquiry form. Our team can then follow up to discuss availability and the final quotation.",
    },
    {
        category: "Booking",
        question: "Can I change my travel dates after booking?",
        answer: "Date changes depend on accommodation, transport and activity availability, as well as the applicable booking terms. Contact the team as early as possible to discuss a change.",
    },
    {
        category: "Booking",
        question: "Will I receive a booking confirmation?",
        answer: "A booking enquiry submitted through this demonstration website is stored in your browser only. It is not a confirmed reservation. A real confirmation process must be connected before the website goes live.",
    },
    {
        category: "Payments",
        question: "What payment methods are accepted?",
        answer: "Accepted payment methods and payment schedules must be confirmed with the safari operator before booking. No live payment gateway is connected to this demonstration website.",
    },
    {
        category: "Payments",
        question: "Are the prices shown final?",
        answer: "Displayed package prices are illustrative. Final prices may depend on travel dates, group size, accommodation, availability and selected inclusions. Request a quotation before making travel arrangements.",
    },
    {
        category: "Travel Information",
        question: "What should I pack for an African safari?",
        answer: "Comfortable neutral-coloured clothing, sun protection, a hat, comfortable footwear, personal medication, travel documents and binoculars may be useful. Your final packing list should reflect the season and itinerary.",
    },
    {
        category: "Travel Information",
        question: "When is the best time to visit Kenya or Tanzania?",
        answer: "The best time depends on your destination and interests. Wildlife viewing, migration movements, weather and crowd levels vary throughout the year. Ask for destination-specific guidance for your planned dates.",
    },
    {
        category: "Travel Information",
        question: "Do I need travel insurance?",
        answer: "Travel insurance is strongly recommended. Review the policy carefully to ensure it covers your activities, medical needs, cancellations and emergency travel arrangements.",
    },
    {
        category: "Travel Information",
        question: "Do I need a visa or vaccinations?",
        answer: "Entry requirements and health recommendations depend on your nationality, travel history and itinerary. Check current official government and healthcare guidance before travelling.",
    },
];

const categoryIcons = [
    Compass,
    Compass,
    CalendarDays,
    CreditCard,
    Plane,
];

export default function FAQClient() {
    const [activeCategory, setActiveCategory] = useState("All Questions");
    const [search, setSearch] = useState("");
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const filteredFAQs = useMemo(() => {
        return faqs.filter((faq) => {
            const matchesCategory =
                activeCategory === "All Questions" ||
                faq.category === activeCategory;

            const searchText = `${faq.question} ${faq.answer}`.toLowerCase();
            const matchesSearch = searchText.includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, search]);

    return (
        <main className="min-h-screen bg-[var(--background)]">
            <section className="relative overflow-hidden bg-[#183D32] px-5 py-20 text-center text-white sm:py-28">
                <div className="absolute -right-28 -top-32 h-80 w-80 rounded-full border-[45px] border-white/5" />
                <div className="absolute -bottom-44 -left-20 h-96 w-96 rounded-full border-[55px] border-white/5" />

                <div className="relative mx-auto max-w-3xl">
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C27A]">
                        <MessageCircle size={15} />
                        We're here to help
                    </span>

                    <h1 className="font-heading text-4xl leading-tight sm:text-5xl md:text-6xl">
                        Frequently Asked Questions
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                        Find answers to common questions and get ready for your next
                        unforgettable African safari.
                    </p>

                    <div className="mx-auto mt-9 flex max-w-xl items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur">
                        <Search className="shrink-0 text-white/70" size={20} />
                        <input
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setOpenIndex(null);
                            }}
                            placeholder="Search your question..."
                            className="w-full bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-white/55"
                        />
                    </div>
                </div>
            </section>

            <section className="container-width py-16 sm:py-20">
                <div className="mb-10 flex flex-wrap justify-center gap-2">
                    {categories.map((category, index) => {
                        const Icon = categoryIcons[index];

                        return (
                            <button
                                key={category}
                                onClick={() => {
                                    setActiveCategory(category);
                                    setOpenIndex(null);
                                }}
                                className={`flex items-center gap-2 rounded-full border px-4 py-3 text-xs font-semibold transition sm:text-sm ${activeCategory === category
                                        ? "border-[#183D32] bg-[#183D32] text-white"
                                        : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent)]"
                                    }`}
                            >
                                <Icon size={15} />
                                {category}
                            </button>
                        );
                    })}
                </div>

                <div className="mx-auto max-w-4xl">
                    <div className="mb-7 flex items-center justify-between">
                        <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
                            {activeCategory === "All Questions" ? "All questions" : activeCategory}
                        </h2>
                        <span className="text-xs text-[var(--muted)]">
                            {filteredFAQs.length} questions
                        </span>
                    </div>

                    <div className="space-y-3">
                        {filteredFAQs.map((faq, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <motion.div
                                    layout
                                    key={faq.question}
                                    className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                                    >
                                        <span className="text-sm font-semibold leading-6 text-[var(--foreground)] sm:text-base">
                                            {faq.question}
                                        </span>
                                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${isOpen ? "rotate-180 bg-[#183D32] text-white" : "bg-[var(--background)] text-[var(--foreground)]"
                                            }`}>
                                            <ChevronDown size={18} />
                                        </span>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.25 }}
                                            >
                                                <div className="border-t border-[var(--border)] px-5 pb-6 pt-4 sm:px-7">
                                                    <p className="text-sm leading-7 text-[var(--muted)]">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>

                    {filteredFAQs.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-[var(--border)] py-16 text-center">
                            <Search className="mx-auto mb-4 text-[var(--muted)]" size={32} />
                            <h3 className="font-heading text-xl text-[var(--foreground)]">
                                No questions found
                            </h3>
                            <p className="mt-2 text-sm text-[var(--muted)]">
                                Try another search term or select a different category.
                            </p>
                            <button
                                onClick={() => {
                                    setSearch("");
                                    setActiveCategory("All Questions");
                                }}
                                className="mt-5 text-sm font-semibold text-[var(--accent)] hover:underline"
                            >
                                Clear filters
                            </button>
                        </div>
                    )}
                </div>

                <div className="mx-auto mt-16 max-w-4xl rounded-3xl bg-[#183D32] p-8 text-center text-white sm:p-12">
                    <MessageCircle className="mx-auto mb-5 text-[#E8C27A]" size={34} />
                    <h2 className="font-heading text-3xl">Still have questions?</h2>
                    <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/70">
                        Our team can help you understand your safari options and plan
                        an experience that suits your travel preferences.
                    </p>
                    <a
                        href="/contact"
                        className="mt-7 inline-flex rounded-full bg-[#E8C27A] px-7 py-3.5 text-sm font-bold text-[#183D32] transition hover:-translate-y-1"
                    >
                        Contact Us
                    </a>
                </div>
            </section>
        </main>
    );
}
