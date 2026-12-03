import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const items = await prisma.education.findMany({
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
        console.error("[API Education GET]", error);

        return NextResponse.json(
            {
                error: "Impossible de récupérer les formations.",
            },
            {
                status: 500,
            }
        );
    }
}
