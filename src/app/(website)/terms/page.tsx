
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Scale, Mail } from "lucide-react";

export const metadata: Metadata = {
    title: "Terms & Conditions",
    description: "Read the terms and conditions for using Safari Adventures.",
};

const sections = [
    {
        title: "1. Acceptance of Terms",
        content: "By accessing or using this website, you agree to these Terms & Conditions. If you do not agree, please discontinue use of the website.",
    },
    {
        title: "2. Website Information",
        content: "The website provides information about safari experiences, destinations and travel packages. Descriptions, photographs, itineraries and prices are for general information and may change. Specific arrangements must be confirmed in writing before a booking is considered final.",
    },
    {
        title: "3. Enquiries and Reservations",
        content: "Submitting an enquiry or booking request does not automatically guarantee availability or confirm a reservation. A booking becomes confirmed only after the relevant operator has accepted it and communicated the applicable confirmation and payment requirements.",
    },
    {
        title: "4. Prices and Payments",
        content: "Prices may vary according to travel dates, group size, accommodation, availability, taxes and selected services. Final prices, payment deadlines, currency and accepted payment methods should be provided before a customer commits to a booking.",
    },
    {
        title: "5. Changes and Cancellations",
        content: "Changes, cancellations, refunds and applicable charges are subject to the specific booking terms communicated for the selected safari. Customers should review those terms before making any payment.",
    },
    {
        title: "6. Travel Documents and Requirements",
        content: "Travellers are responsible for checking passport validity, visas, entry conditions, health advice, vaccinations and other travel requirements applicable to their nationality and itinerary. Official government guidance should always be consulted.",
    },
    {
        title: "7. Wildlife and Outdoor Activities",
        content: "Safari activities take place in natural environments and may involve inherent risks. Travellers must follow instructions provided by qualified guides and activity operators, respect wildlife and comply with local park and conservation rules.",
    },
    {
        title: "8. Traveller Responsibilities",
        content: "Travellers should provide accurate booking information, disclose relevant requirements, follow safety instructions, respect local communities and ensure that they have appropriate travel insurance.",
    },
    {
        title: "9. Limitation of Responsibility",
        content: "To the extent permitted by applicable law, the website operator's responsibility for interruptions, inaccuracies, third-party services or events outside reasonable control may be limited. Nothing in these terms excludes rights or liabilities that cannot legally be excluded.",
    },
    {
        title: "10. Intellectual Property",
        content: "Website text, branding, design and original content may be protected by intellectual property laws. You may not copy, reproduce, distribute or commercially use protected content without appropriate permission.",
    },
    {
        title: "11. External Links",
        content: "Links to external websites are provided for convenience. The website operator does not control or guarantee the content, availability or practices of external websites.",
    },
    {
        title: "12. Changes to These Terms",
        content: "These terms may be updated from time to time. Updated terms will be published on this page. Continued use of the website after an update may be subject to the revised terms.",
    },
];

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-[var(--background)]">
            <section className="bg-[#183D32] px-5 py-20 text-white sm:py-24">
                <div className="container-width">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#E8C27A]">
                        <FileText size={29} />
                    </div>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#E8C27A]">
                        Important information
                    </p>
                    <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl">
                        Terms & Conditions
                    </h1>
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                        Please read these terms carefully before using our website or
                        enquiring about a safari experience.
                    </p>
                    <p className="mt-6 text-xs text-white/55">
                        Last updated: December 8, 2026
                    </p>
                </div>
            </section>

            <section className="container-width grid gap-10 py-14 lg:grid-cols-[260px_1fr] lg:py-20">
                <aside className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:sticky lg:top-28">
                    <Scale className="mb-4 text-[var(--accent)]" size={27} />
                    <h2 className="font-heading text-xl font-semibold text-[var(--foreground)]">
                        Fair and clear terms
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                        Understand the important conditions relating to website use,
                        enquiries and safari arrangements.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
                    >
                        Contact Us <Mail size={15} />
                    </Link>
                </aside>

                <article className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9 lg:p-11">
                    <p className="mb-9 text-sm leading-7 text-[var(--muted)]">
                        These terms are a general template for a safari website. They
                        must be reviewed and adapted to the actual operator, booking
                        process, cancellation rules, applicable jurisdiction and
                        consumer protection requirements before going live.
                    </p>

                    <div className="space-y-9">
                        {sections.map((section) => (
                            <section key={section.title}>
                                <h2 className="font-heading text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                                    {section.title}
                                </h2>
                                <p className="mt-3 text-sm leading-8 text-[var(--muted)]">
                                    {section.content}
                                </p>
                            </section>
                        ))}
                    </div>

                    <div className="mt-12 rounded-2xl bg-[var(--background)] p-6">
                        <h2 className="font-heading text-xl font-semibold text-[var(--foreground)]">
                            Need clarification?
                        </h2>
                        <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                            Please contact our team if you have questions about these
                            terms or a safari enquiry.
                        </p>
                        <Link
                            href="/contact"
                            className="mt-4 inline-flex rounded-full bg-[#183D32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#245342]"
                        >
                            Contact Us
                        </Link>
                    </div>
                </article>
            </section>
        </main>
    );
}
