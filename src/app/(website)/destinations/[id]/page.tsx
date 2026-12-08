
import { notFound } from "next/navigation";
import DestinationDetailsClient from "@/components/destinations/DestinationDetailsClient";
import { destinations } from "@/data/safariData";

export function generateStaticParams() {
    return destinations.map((destination) => ({
        id: String(destination.id),
    }));
}

export default async function DestinationDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const destinationId = Number(id);

    if (!Number.isInteger(destinationId) || destinationId <= 0) {
        notFound();
    }

    return <DestinationDetailsClient id={destinationId} />;
}
