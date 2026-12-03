import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import { prisma } from "@/lib/prisma";

type EditProjectProps = {
    params: Promise<{ id: string }>;
};

function ProjectFormSkeleton() {
    return (
        <div className="animate-pulse space-y-6">
            <div className="h-8 w-1/3 rounded bg-gray-200" />
            <div className="h-12 rounded bg-gray-200" />
            <div className="h-32 rounded bg-gray-200" />
            <div className="h-10 w-32 rounded bg-gray-200" />
        </div>
    );
}

async function EditProjectContent({
    params,
}: EditProjectProps) {
    const { id } = await params;

    const project = await prisma.project.findUnique({
        where: { id },
    });

    if (!project) {
        notFound();
    }

    return (
        <ProjectForm
            initial={{
                ...project,
                lien: project.lien ?? undefined,
                lienCodeSource:
                    project.lienCodeSource ?? undefined,
            }}
            id={project.id}
        />
    );
}

export default function EditProject({
    params,
}: EditProjectProps) {
    return (
        <Suspense fallback={<ProjectFormSkeleton />}>
            <EditProjectContent params={params} />
        </Suspense>
    );
}