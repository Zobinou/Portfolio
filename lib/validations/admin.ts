import { z } from "zod";

export const PROJECT_TYPES = [
    "PERSONNEL",
    "SCOLAIRE",
    "ENTREPRISE",
    "OPEN_SOURCE",
    "INSTITUTIONNEL",
] as const;

export const APPLICATION_TYPES = [
    "WEB",
    "MOBILE",
    "DESKTOP",
    "API",
    "LIBRARY",
    "ERP",
    "DATA",
    "GAME",
    "OTHER",
] as const;

export const projectSchema = z.object({
    titre: z.string().min(1, "Le titre est requis").max(100),
    description: z
        .string()
        .min(10, "La description doit contenir au moins 10 caractères")
        .max(5000),
    lien: z.string().url("Lien invalide").or(z.literal("")).optional(),
    lienCodeSource: z
        .string()
        .url("Lien du code source invalide")
        .min(1, "Le lien du code source est requis"),
    typeProjet: z.enum(PROJECT_TYPES),
    typeApplication: z.enum(APPLICATION_TYPES),
    technologies: z.array(z.string()).min(1, "Au moins une technologie est requise"),
    drivePhotos: z
        .array(z.string().url("URL d'image invalide"))
        .default([]),
    featured: z.boolean().default(false),
    published: z.boolean().default(false),
    likes: z.number().int().min(0).default(0),
});

export const skillSchema = z.object({
    name: z.string().min(1),
    percent: z.number().int().min(0).max(100),
    icon: z.string().min(1),
    order: z.number().int().optional(),
});

export const qualitySchema = z.object({
    label: z.string().min(1),
    order: z.number().optional(),
});

export const educationSchema = z.object({
    titre: z.string(),
    organisation: z.string(),
    lieu: z.string(),
    periode: z.string(),
    current: z.boolean().optional(),
    order: z.number().optional(),
});

export const experienceSchema = z.object({
    titre: z.string(),
    organisation: z.string().optional(),
    description: z.string(),
    periode: z.string(),
    current: z.boolean().optional(),
    order: z.number().optional(),
});

export const testimonialSchema = z.object({
    quote: z.string(),
    name: z.string(),
    poste: z.string(),
    photo: z.string().optional(),
    order: z.number().optional(),
});