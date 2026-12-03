import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const testimonials = await prisma.testimonial.findMany({
            orderBy: {
                order: "asc",
            },
        });

        return NextResponse.json(testimonials, {
            status: 200,
            headers: {
                "Cache-Control": "no-store, max-age=0",
            },
        });
    } catch (error) {
        console.error("[API Testimonials GET]", error);

        return NextResponse.json(
            {
                error: "Impossible de récupérer les témoignages.",
            },
            {
                status: 500,
            }
        );
    }
}