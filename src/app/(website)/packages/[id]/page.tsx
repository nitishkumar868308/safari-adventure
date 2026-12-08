
import { Suspense } from "react";
import { notFound } from "next/navigation";
import PackageDetailsClient from "@/components/packages/PackageDetailsClient";
import { safariPackages } from "@/data/safariData";

export function generateStaticParams() {
    return safariPackages.map((pkg) => ({
        id: String(pkg.id),
    }));
}

export default function PackageDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[65vh] items-center justify-center">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--primary)]" />
                </div>
            }
        >
            <PackageDetailsContent params={params} />
        </Suspense>
    );
}

async function PackageDetailsContent({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const packageId = Number(id);

    if (!Number.isInteger(packageId) || packageId <= 0) {
        notFound();
    }

    return <PackageDetailsClient id={packageId} />;
}
