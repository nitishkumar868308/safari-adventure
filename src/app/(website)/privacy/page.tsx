
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, LockKeyhole, Mail } from "lucide-react";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Learn how Safari Adventures handles information and privacy.",
};

const sections = [
    {
        title: "1. Introduction",
        content: "This Privacy Policy explains how Safari Adventures may collect, use and protect information when visitors browse this website or contact us about safari experiences. By using the website, you acknowledge this policy.",
    },
    {
        title: "2. Information We May Collect",
        content: "Depending on the services you use, information may include your name, email address, phone number, country of residence, travel dates, number of guests, destination preferences and details you voluntarily include in an enquiry.",
    },
    {
        title: "3. How We Use Information",
        content: "Information may be used to respond to enquiries, prepare safari quotations, discuss travel arrangements, manage bookings, provide customer support, improve the website and meet applicable legal obligations.",
    },
    {
        title: "4. Cookies and Website Technologies",
        content: "This website may use cookies or similar technologies for essential functionality, theme preferences, website performance and user experience. You can manage cookies through your browser settings where supported.",
    },
    {
        title: "5. Information Sharing",
        content: "Where necessary to arrange a safari, information may be shared with relevant accommodation providers, transport operators, guides or other service providers. Information may also be disclosed where required by applicable law. Personal information should not be sold to third parties.",
    },
    {
        title: "6. Data Security",
        content: "Reasonable measures should be used to protect personal information against unauthorised access, loss, misuse or disclosure. However, no method of transmission or electronic storage can be guaranteed to be completely secure.",
    },
    {
        title: "7. Data Retention",
        content: "Personal information should be retained only for as long as reasonably necessary for the purposes for which it was collected, including customer support, legitimate business requirements and applicable legal obligations.",
    },
    {
        title: "8. Your Privacy Rights",
        content: "Depending on the laws applicable to you, you may have rights to request access to, correction of or deletion of your personal information, or to object to certain processing. You may contact the website operator to make a privacy request.",
    },
    {
        title: "9. Third-Party Websites",
        content: "The website may contain links to third-party websites. Their privacy practices and content are outside the control of Safari Adventures. Please review their policies before providing personal information.",
    },
    {
        title: "10. Changes to This Policy",
        content: "This Privacy Policy may be updated when website features, services or applicable legal requirements change. The latest version should be published on this page with its effective date.",
    },
];

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-[var(--background)]">
            <section className="bg-[#183D32] px-5 py-20 text-white sm:py-24">
                <div className="container-width">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#E8C27A]">
                        <ShieldCheck size={30} />
                    </div>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#E8C27A]">
                        Your trust matters
                    </p>
                    <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl">
                        Privacy Policy
                    </h1>
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                        We believe your personal information deserves care, transparency
                        and respect.
                    </p>
                    <p className="mt-6 text-xs text-white/55">
                        Last updated: December 8, 2026
                    </p>
                </div>
            </section>

            <section className="container-width grid gap-10 py-14 lg:grid-cols-[260px_1fr] lg:py-20">
                <aside className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:sticky lg:top-28">
                    <LockKeyhole className="mb-4 text-[var(--accent)]" size={25} />
                    <h2 className="font-heading text-xl font-semibold text-[var(--foreground)]">
                        Your privacy
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                        Read how information may be collected, used and protected.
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
                        Please review this policy carefully. The following is a
                        general website privacy policy template and should be
                        customised to reflect the actual business, data practices,
                        service providers and applicable laws before publication.
                    </p>

                    <div className="space-y-9">
                        {sections.map((section) => (
                            <section key={section.title} id={section.title.slice(0, 2)}>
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
                            Privacy questions?
                        </h2>
                        <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                            If you have questions or requests about personal information,
                            please contact us through our contact page.
                        </p>
                        <Link
                            href="/contact"
                            className="mt-4 inline-flex rounded-full bg-[#183D32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#245342]"
                        >
                            Contact Our Team
                        </Link>
                    </div>
                </article>
            </section>
        </main>
    );
}
