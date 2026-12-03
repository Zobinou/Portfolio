import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const skills = await prisma.skill.findMany({
            orderBy: {
                order: "asc",
            },
        });

        return NextResponse.json(skills, {
            status: 200,
            headers: {
                "Cache-Control": "no-store, max-age=0",
            },
        });
    } catch (error) {
        console.error("[API Skills GET]", error);

        return NextResponse.json(
            {
                error: "Impossible de récupérer les compétences.",
            },
            {
                status: 500,
            }
        );
    }
}
