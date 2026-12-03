import { ContactContent, ContactLoading } from "@/components/sections/ContactPage";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "Contact | Zo Lantosoa",
    description:
        "Contactez Zo Lantosoa pour discuter d'un projet, d'une alternance ou d'une opportunité de collaboration.",
};

export default function ContactPage() {
    return (
        <main className="relative isolate min-h-screen overflow-hidden pt-12">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-40 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-[55%] -z-10 h-96 w-96 rounded-full bg-accent-blue/10 blur-[120px]"
            />

            <Suspense fallback={<ContactLoading />}>
                <ContactContent />
            </Suspense>
        </main>
    );
}