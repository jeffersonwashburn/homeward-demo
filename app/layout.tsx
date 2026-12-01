import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { DemoStateProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Homeward — Demo",
  description:
    "Class demo of the Homeward fintech concept. Not a real financial service.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen h-full font-sans antialiased text-slate-900">
        <DemoStateProvider>{children}</DemoStateProvider>
      </body>
    </html>
  );
}
