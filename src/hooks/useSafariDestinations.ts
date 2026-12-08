
"use client";

import { useEffect, useState } from "react";
import {
    getDefaultDestinations,
    getStoredDestinations,
    type SafariDestination,
} from "@/lib/destinationStorage";

export function useSafariDestinations() {
    const [destinations, setDestinations] = useState<
        SafariDestination[]
    >(getDefaultDestinations);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDestinations = () => {
            setDestinations(getStoredDestinations());
            setLoading(false);
        };

        loadDestinations();

        window.addEventListener(
            "storage",
            loadDestinations
        );

        window.addEventListener(
            "safari-destinations-updated",
            loadDestinations
        );

        return () => {
            window.removeEventListener(
                "storage",
                loadDestinations
            );

            window.removeEventListener(
                "safari-destinations-updated",
                loadDestinations
            );
        };
    }, []);

    return {
        destinations,
        loading,
    };
}
