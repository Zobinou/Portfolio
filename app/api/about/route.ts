import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const about = await prisma.about.findFirst({
            include: {
                stats: {
                    orderBy: {
                        order: "asc",
                    },
                },
            },
            orderBy: {
                updatedAt: "desc",
            },
        });

        if (!about) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Aucune section À propos n'a été trouvée.",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(about);
    } catch (error) {
        console.error("[Public About API] GET:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Impossible de récupérer les informations À propos.",
            },
            { status: 500 }
        );
    }
}
