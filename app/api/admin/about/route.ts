import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { aboutSchema } from "@/lib/validations/about";

const includeStats = {
    stats: {
        orderBy: {
            order: "asc" as const,
        },
    },
};

export async function GET() {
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
        const aboutSections = await prisma.about.findMany({
            include: includeStats,
            orderBy: {
                updatedAt: "desc",
            },
        });

        return NextResponse.json({
            success: true,
            data: aboutSections,
        });
    } catch (error) {
        console.error("[Admin About] GET:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Impossible de récupérer les sections About.",
            },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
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

        const about = await prisma.about.create({
            data: {
                ...fields,
                stats: {
                    create: stats.map((stat, index) => ({
                        ...stat,
                        order: index,
                    })),
                },
            },
            include: includeStats,
        });

        return NextResponse.json(
            {
                success: true,
                message: "La section About a été créée avec succès.",
                data: about,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("[Admin About] POST:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Impossible de créer la section About.",
            },
            { status: 500 }
        );
    }
}