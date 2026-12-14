import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutForm from "@/components/admin/AboutForm";

export const metadata: Metadata = {
    title: "Modifier À propos | Admin Zo Lantosoa",
    description: "Modification d'une section À propos.",
};

export const instant = false;

type PageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function EditAboutPage({
    params,
}: PageProps) {
    const { id } = await params;

    if (!id) {
        notFound();
    }

    return (
        <main className="w-full min-w-0">
            <AboutForm id={id} />
        </main>
    );
}
