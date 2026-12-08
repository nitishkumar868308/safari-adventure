
import { safariPackages } from "@/data/safariData";

export type SafariPackage = {
    id: number;
    name: string;
    location: string;
    duration: string;
    price: number;
    category: string;
    rating: number;
    reviews: number;
    image: string;
    imagePosition?: string;
    tag?: string;
    description?: string;
    featured?: boolean;
};

export const PACKAGE_STORAGE_KEY = "safariPackages";

export function getDefaultPackages(): SafariPackage[] {
    return safariPackages.map((item) => ({
        ...item,
        featured: Boolean(item.tag),
    }));
}

export function getStoredPackages(): SafariPackage[] {
    if (typeof window === "undefined") return getDefaultPackages();

    try {
        const saved = localStorage.getItem(PACKAGE_STORAGE_KEY);

        if (!saved) return getDefaultPackages();

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed) ? parsed : getDefaultPackages();
    } catch {
        return getDefaultPackages();
    }
}


export function saveStoredPackages(packages: SafariPackage[]) {
    localStorage.setItem(PACKAGE_STORAGE_KEY, JSON.stringify(packages));

    window.dispatchEvent(new Event("safari-packages-updated"));
}

