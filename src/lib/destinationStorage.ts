
import { destinations } from "@/data/safariData";

export type SafariDestination = {
    id: number;
    name: string;
    country: string;
    description: string;
    image: string;
    imagePosition?: string;
    tours: number;
};

export const DESTINATION_STORAGE_KEY = "safariDestinations";

export function getDefaultDestinations(): SafariDestination[] {
    return destinations.map((item) => ({
        ...item,
    }));
}

export function getStoredDestinations(): SafariDestination[] {
    if (typeof window === "undefined") {
        return getDefaultDestinations();
    }

    try {
        const saved = localStorage.getItem(DESTINATION_STORAGE_KEY);

        if (!saved) {
            return getDefaultDestinations();
        }

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed)
            ? parsed
            : getDefaultDestinations();
    } catch {
        return getDefaultDestinations();
    }
}

export function saveStoredDestinations(
    items: SafariDestination[]
) {
    localStorage.setItem(
        DESTINATION_STORAGE_KEY,
        JSON.stringify(items)
    );

    window.dispatchEvent(
        new Event("safari-destinations-updated")
    );
}
