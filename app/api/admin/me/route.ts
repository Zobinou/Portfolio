import { NextResponse } from "next/server";
import { getAdminProfile } from "@/lib/admin-profile";

export async function GET() {
    try {
        const profile = await getAdminProfile();

        if (!profile) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Administrateur non connecté ou non autorisé.",
                    isOnline: false,
                    status: "offline",
                },
                { status: 401 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Profil administrateur récupéré.",
                data: profile,
            },
            {
                status: 200,
                headers: {
                    "Cache-Control": "private, no-store, max-age=0",
                },
            }
        );
    } catch (error) {
        console.error(
            "Erreur API Admin Profile:",
            error
        );

        return NextResponse.json(
            {
                success: false,
                message: "Impossible de récupérer le profil administrateur.",
            },
            { status: 500 }
        );
    }
}