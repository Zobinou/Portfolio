import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface RouteContext {
    params: Promise<{
        slug: string;
    }>;
}

export async function GET(
    _request: Request,
    { params }: RouteContext
) {
    try {
        const { slug } = await params;

        const project = await prisma.project.findFirst({
            where: {
                id: slug,
                published: true,
            },
        });

        if (!project) {
            return NextResponse.json(
                { error: "Projet introuvable." },
                { status: 404 }
            );
        }

        return NextResponse.json(project);
    } catch (error) {
        console.error("[API Project Detail GET]", error);

        return NextResponse.json(
            { error: "Impossible de récupérer ce projet." },
            { status: 500 }
        );
    }
}