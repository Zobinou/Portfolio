import "dotenv/config";
import { prisma } from "../lib/prisma";

async function main() {
    console.log("🧹 Suppression des anciennes données About...");

    // Supprime la section "main".
    // Les statistiques liées sont supprimées automatiquement
    // grâce à onDelete: Cascade dans le schéma Prisma.
    const result = await prisma.about.deleteMany({
        where: {
            id: "main",
        },
    });

    if (result.count === 0) {
        console.log("ℹ️ Aucune ancienne section avec l'ID 'main' trouvée.");
        return;
    }

    console.log("✅ Nettoyage terminé !");
    console.log(`🗑️ Sections About supprimées : ${result.count}`);
    console.log("📊 Les statistiques associées ont également été supprimées.");
}

main()
    .catch((error) => {
        console.error("❌ Erreur pendant le nettoyage :", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });