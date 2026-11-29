
import "dotenv/config";
import { prisma } from "../lib/prisma";

/**
 * Données initiales de la section About
 */
const aboutContent = {
    badge: "About Me",

    titlePrefix: "Je suis passionnée par la création de ",
    titleHighlight: "solutions digitales",

    description:
        "Étudiante en L2 informatique à la Haute École d'Informatique (HEI), je me spécialise en développement frontend. J'aime transformer des idées en interfaces modernes, accessibles et performantes. Actuellement à la recherche d'une alternance, je souhaite mettre mes compétences au service de projets concrets tout en continuant à apprendre au quotidien.",

    highlightTitle: "Toujours prête à apprendre",
    highlightDescription:
        "Curiosité, créativité et amélioration continue.",
};

/**
 * Statistiques affichées dans la section About
 */
const aboutStats = [
    {
        icon: "Code2",
        value: "5+",
        label: "Projets réalisés",
        description: "Des idées transformées en solutions.",
    },
    {
        icon: "Users",
        value: "3+",
        label: "Projets en équipe",
        description: "Collaboration et partage.",
    },
    {
        icon: "Layers",
        value: "10+",
        label: "Technologies",
        description: "Un environnement technique varié.",
    },
    {
        icon: "Rocket",
        value: "100%",
        label: "Passion & Dévotion",
        description: "Motivation et apprentissage continu.",
    },
];

async function main() {
    console.log("🌱 Initialisation des données About...");

    // Éviter de créer des doublons si le seed est exécuté plusieurs fois.
    const existingAbout = await prisma.about.findFirst({
        select: {
            id: true,
        },
    });

    if (existingAbout) {
        console.log("ℹ️ Une section About existe déjà.");
        console.log(`📝 Identifiant : ${existingAbout.id}`);
        console.log("Aucune nouvelle donnée n'a été créée.");
        return;
    }

    // L'identifiant est généré automatiquement par Prisma avec cuid().
    const about = await prisma.about.create({
        data: {
            ...aboutContent,

            stats: {
                create: aboutStats.map((stat, index) => ({
                    ...stat,
                    order: index,
                })),
            },
        },

        include: {
            stats: {
                orderBy: {
                    order: "asc",
                },
            },
        },
    });

    console.log("✅ Section About créée avec succès !");
    console.log(`📝 Identifiant généré : ${about.id}`);
    console.log(`📊 Nombre de statistiques : ${about.stats.length}`);
}

main()
    .catch((error) => {
        console.error("❌ Erreur lors du seed About :", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
