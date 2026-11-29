import "server-only";

import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/admin-auth";

export async function getAdminProfile() {
    const session = await getAdminSession();

    if (!session) {
        return null;
    }

    const user = session.user;

    const githubAccount = await prisma.account.findFirst({
        where: {
            userId: user.id,
            providerId: "github",
        },
        select: {
            providerId: true,
            createdAt: true,
        },
    });

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
        emailVerified: user.emailVerified,

        provider: githubAccount?.providerId ?? null,
        githubConnected: Boolean(githubAccount),

        accountCreatedAt: user.createdAt,
        accountUpdatedAt: user.updatedAt,

        sessionCreatedAt: session.session.createdAt,
        sessionExpiresAt: session.session.expiresAt,

        status: "active" as const,
        isOnline: true,
    };
}
