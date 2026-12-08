
"use client";

import { useEffect, useState } from "react";
import {
    getDefaultPackages,
    getStoredPackages,
    type SafariPackage,
} from "@/lib/packageStorage";

export function useSafariPackages() {
    const [packages, setPackages] = useState<SafariPackage[]>(getDefaultPackages());
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPackages = () => {
            setPackages(getStoredPackages());
            setLoading(false);
        };

        loadPackages();

        window.addEventListener("storage", loadPackages);
        window.addEventListener("safari-packages-updated", loadPackages);

        return () => {
            window.removeEventListener("storage", loadPackages);
            window.removeEventListener("safari-packages-updated", loadPackages);
        };
    }, []);

    return { packages, loading };
}
