import { z } from "zod";

export const ABOUT_STAT_ICONS = [
    "Code2",
    "Users",
    "Layers",
    "Rocket",
    "Sparkles",
    "GraduationCap",
    "Briefcase",
    "Globe",
    "Database",
    "Smartphone",
    "Monitor",
    "Lightbulb",
    "Award",
] as const;

export const aboutStatSchema = z.object({
    icon: z.enum(ABOUT_STAT_ICONS),
    value: z.string().trim().min(1, "La valeur est requise").max(30),
    label: z.string().trim().min(1, "Le titre est requis").max(80),
    description: z.string().trim().min(1, "La description est requise").max(180),
    order: z.number().int().optional(),
});

export const aboutSchema = z.object({
    badge: z.string().trim().min(1, "Le badge est requis").max(50),

    titlePrefix: z.string().trim().min(1, "Le titre est requis").max(200),

    titleHighlight: z.string().trim().min(1, "Le titre mis en avant est requis").max(100),

    description: z.string().trim().min(10, "La présentation doit contenir au moins 10 caractères").max(2000),

    highlightTitle: z.string().trim().min(1, "Le titre de l'encadré est requis").max(100),

    highlightDescription: z.string().trim().min(1, "La description de l'encadré est requise").max(250),

    objectives: z.string().trim().min(10, "Les objectifs doivent contenir au moins 10 caractères").max(1000),

    interests: z
        .array(z.string().trim().min(1, "Un centre d'intérêt est requis").max(120))
        .min(1, "Ajoutez au moins un centre d'intérêt")
        .max(10, "Vous pouvez ajouter 10 centres d'intérêt au maximum"),

    stats: z
        .array(aboutStatSchema)
        .max(8, "Vous pouvez ajouter 8 statistiques au maximum"),
});

export type AboutFormValues = z.infer<typeof aboutSchema>;
export type AboutStatValues = z.infer<typeof aboutStatSchema>;