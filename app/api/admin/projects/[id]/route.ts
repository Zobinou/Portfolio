import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { projectSchema } from "@/lib/validations/admin";

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    if (!(await requireAdmin())) {
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }

    try {
        const { id } = await params;
        const body: unknown = await req.json();

        // Valider les champs reçus sans exiger tous les champs.
        const validation = projectSchema.partial().safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    message: "Les données envoyées sont invalides.",
                    errors: validation.error.flatten(),
                },
                { status: 400 }
            );
        }

        const data = validation.data;

        const project = await prisma.project.update({
            where: { id },
            data: {
                ...data,

                ...(data.drivePhotos !== undefined && {
                    drivePhotos: data.drivePhotos,
                }),
            },
        });

        return NextResponse.json({
            message: "Projet modifié avec succès.",
            project,
        });
    } catch (error) {
        console.error("[Admin Projects PATCH]", error);

        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "P2025"
        ) {
            return NextResponse.json(
                { message: "Projet introuvable." },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: "Impossible de modifier le projet." },
            { status: 500 }
        );
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    if (!(await requireAdmin())) {
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }

    try {
        const { id } = await params;

        await prisma.project.delete({
            where: { id },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("[Admin Projects DELETE]", error);

        return NextResponse.json(
            { message: "Impossible de supprimer le projet." },
            { status: 500 }
        );
    }
}