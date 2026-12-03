import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET() {
    try {
        const projects = await prisma.project.findMany({
            where: {
                published: true,
            },
            orderBy: [
                { order: "asc" },
                { createdAt: "desc" },
            ],
        });

        return NextResponse.json(projects);
    } catch (error) {
        console.error("[API Projects GET]", error);

        return NextResponse.json(
            { error: "Impossible de récupérer les projets." },
            { status: 500 }
        );
    }
}
