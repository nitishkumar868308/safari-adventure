
import Link from "next/link";

export default function LegalLinks() {
    return (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
            <Link href="/faq" className="transition hover:text-[var(--accent)]">
                FAQs
            </Link>
            <Link href="/privacy" className="transition hover:text-[var(--accent)]">
                Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-[var(--accent)]">
                Terms & Conditions
            </Link>
        </div>
    );
}
