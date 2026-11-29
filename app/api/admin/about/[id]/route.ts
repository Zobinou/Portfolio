import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { aboutSchema } from "@/lib/validations/about";

type RouteContext = {
    params: Promise<{
        id: string;
    }>;
};

const includeStats = {
    stats: {
        orderBy: {
            order: "asc" as const,
        },
    },
};

export async function GET(
    _request: Request,
    { params }: RouteContext
) {
    if (!(await requireAdmin())) {
        return NextResponse.json(
            {
                success: false,
                message: "Non autorisé.",
            },
            { status: 401 }
        );
    }

    try {
        const { id } = await params;

        const about = await prisma.about.findUnique({
            where: { id },
            include: includeStats,
        });

        if (!about) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Section About introuvable.",
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: about,
        });
    } catch (error) {
        console.error("[Admin About] GET [id]:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Impossible de récupérer cette section About.",
            },
            { status: 500 }
        );
    }
}

export async function PATCH(
    request: Request,
    { params }: RouteContext
) {
    if (!(await requireAdmin())) {
        return NextResponse.json(
            {
                success: false,
                message: "Non autorisé.",
            },
            { status: 401 }
        );
    }

    try {
        const { id } = await params;
        const body: unknown = await request.json();

        const parsed = aboutSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Données invalides.",
                    errors: parsed.error.flatten(),
                },
                { status: 400 }
            );
        }

        const { stats, ...fields } = parsed.data;

        const existingAbout = await prisma.about.findUnique({
            where: { id },
            select: { id: true },
        });

        if (!existingAbout) {
            return NextResponse.json(
                {
                    success: false,
                    message: "La section About est introuvable.",
                },
                { status: 404 }
            );
        }

        const updatedAbout = await prisma.about.update({
            where: { id },
            data: {
                ...fields,
                stats: {
                    deleteMany: {},
                    create: stats.map((stat, index) => ({
                        ...stat,
                        order: index,
                    })),
                },
            },
            include: includeStats,
        });

        return NextResponse.json({
            success: true,
            message: "La section About a été modifiée avec succès.",
            data: updatedAbout,
        });
    } catch (error) {
        const prismaError = error as { code?: string };

        if (prismaError.code === "P2025") {
            return NextResponse.json(
                {
                    success: false,
                    message: "La section About est introuvable.",
                },
                { status: 404 }
            );
        }

        console.error("[Admin About] PATCH [id]:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Impossible de modifier cette section About.",
            },
            { status: 500 }
        );
    }
}

export async function DELETE(
    _request: Request,
    { params }: RouteContext
) {
    if (!(await requireAdmin())) {
        return NextResponse.json(
            {
                success: false,
                message: "Non autorisé.",
            },
            { status: 401 }
        );
    }

    try {
        const { id } = await params;

        const existingAbout = await prisma.about.findUnique({
            where: { id },
            select: { id: true },
        });

        if (!existingAbout) {
            return NextResponse.json(
                {
                    success: false,
                    message: "La section About est introuvable.",
                },
                { status: 404 }
            );
        }

        await prisma.about.delete({
            where: { id },
        });

        return NextResponse.json({
            success: true,
            message: "La section About a été supprimée avec succès.",
        });
    } catch (error) {
        console.error("[Admin About] DELETE [id]:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Impossible de supprimer cette section About.",
            },
            { status: 500 }
        );
    }
}