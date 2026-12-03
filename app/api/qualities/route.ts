import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const items = await prisma.quality.findMany({
            orderBy: {
                order: "asc",
            },
        });

        return NextResponse.json(items, {
            status: 200,
            headers: {
                "Cache-Control": "no-store, max-age=0",
            },
        });
    } catch (error) {
        console.error("[API Qualities GET]", error);

        return NextResponse.json(
            {
                error: "Impossible de récupérer les qualités.",
            },
            {
                status: 500,
            }
        );
    }
}
