import type { Metadata } from "next";
import AboutForm from "@/components/admin/AboutForm";

export const metadata: Metadata = {
    title: "Nouvelle section À propos | Admin Zo Lantosoa",
    description: "Création d'une section À propos.",
};

export default function NewAboutPage() {
    return (
        <main className="w-full min-w-0">
            <AboutForm />
        </main>
    );
}
