import { AboutContent, AboutLoading } from "@/components/sections/AboutPage";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "À propos | Zo Lantosoa",
    description:
        "Découvrez le parcours, la formation et l'expérience professionnelle de Niritsiafoy Lantosoa.",
};

export default function AboutPage() {
    return (
        <Suspense fallback={<AboutLoading />}>
            <AboutContent />
        </Suspense>
    );
}