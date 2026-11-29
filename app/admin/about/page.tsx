import type { Metadata } from "next";
import AboutList from "@/components/admin/AboutList";

export const metadata: Metadata = {
    title: "Gestion À propos | Admin Zo Lantosoa",
    description: "Gestion des sections À propos du portfolio.",
};

export default function AdminAboutPage() {
    return (
        <main className="w-full min-w-0">
            <AboutList />
        </main>
    );
}
