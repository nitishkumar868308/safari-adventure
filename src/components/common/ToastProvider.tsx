
"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
    return (
        <Toaster
            position="top-right"
            reverseOrder={false}
            gutter={10}
            toastOptions={{
                duration: 3500,
                style: {
                    background: "var(--surface)",
                    color: "var(--foreground)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "14px 18px",
                    fontSize: "14px",
                },
                success: {
                    iconTheme: {
                        primary: "#269B70",
                        secondary: "#ffffff",
                    },
                },
            }}
        />
    );
}
