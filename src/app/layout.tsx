
import type { Metadata } from "next";
import ThemeProvider from "@/components/common/ThemeProvider";
import ToastProvider from "@/components/common/ToastProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Safari Adventures | Explore the Wild",
    template: "%s | Safari Adventures",
  },
  description:
    "Discover unforgettable African safari experiences, wildlife adventures and luxury holiday packages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <ToastProvider />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
