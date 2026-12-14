"use client";

import {
    useCallback,
    useEffect,
    useState,
    type FormEvent,
} from "react";
import {
    Award,
    ArrowDown,
    ArrowLeft,
    ArrowUp,
    Briefcase,
    CheckCircle2,
    Code2,
    Database,
    FileText,
    Globe,
    GraduationCap,
    Hash,
    Info,
    Layers,
    Lightbulb,
    Loader2,
    Monitor,
    Plus,
    RefreshCw,
    Rocket,
    Save,
    Smartphone,
    Sparkles,
    Star,
    Target,
    Trash2,
    Users,
    AlertCircle,
    type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
    ABOUT_STAT_ICONS,
    aboutSchema,
    type AboutFormValues,
    type AboutStatValues,
} from "@/lib/validations/about";

import { notifyAdmin } from "@/lib/admin-notifications";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

type ApiAbout = AboutFormValues & {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    stats: Array<
        AboutStatValues & {
            id?: string;
            aboutId?: string;
        }
    >;
};

type EditableStatField = "icon" | "value" | "label" | "description";

const STAT_ICON_COMPONENTS: Record<string, LucideIcon> = {
    Code2,
    Users,
    Layers,
    Rocket,
    Sparkles,
    GraduationCap,
    Briefcase,
    Globe,
    Database,
    Smartphone,
    Monitor,
    Lightbulb,
    Award,
};

const DEFAULT_OBJECTIVES =
    "Développer mes compétences techniques, acquérir de l'expérience professionnelle et participer à des projets numériques à forte valeur ajoutée.";

const DEFAULT_INTERESTS = [
    "Analyse et exploitation des données",
    "Développement web et conception d'interfaces",
    "ERP et digitalisation des processus",
    "Marketing digital et communication numérique",
    "Innovation et nouvelles technologies",
];

const DEFAULT_FORM: AboutFormValues = {
    badge: "About Me",
    titlePrefix: "Je suis passionnée par la création de ",
    titleHighlight: "solutions digitales",
    description:
        "Étudiante en L2 informatique à la Haute École d'Informatique (HEI), je me spécialise en développement frontend. J'aime transformer des idées en interfaces modernes, accessibles et performantes. Actuellement à la recherche d'une alternance, je souhaite mettre mes compétences au service de projets concrets tout en continuant à apprendre au quotidien.",
    highlightTitle: "Toujours prête à apprendre",
    highlightDescription:
        "Curiosité, créativité et amélioration continue.",
    objectives: DEFAULT_OBJECTIVES,
    interests: DEFAULT_INTERESTS,
    stats: [
        {
            icon: "Code2",
            value: "5+",
            label: "Projets réalisés",
            description: "Des idées transformées en solutions.",
            order: 0,
        },
        {
            icon: "Users",
            value: "3+",
            label: "Projets en équipe",
            description: "Collaboration et partage.",
            order: 1,
        },
        {
            icon: "Layers",
            value: "10+",
            label: "Technologies",
            description: "Un environnement technique varié.",
            order: 2,
        },
        {
            icon: "Rocket",
            value: "100%",
            label: "Passion & Dévotion",
            description: "Motivation et apprentissage continu.",
            order: 3,
        },
    ],
};

const cardClass =
    "border-gray-200 bg-gray-50 shadow-sm dark:border-gray-800 dark:bg-gray-900/60";

const inputClass =
    "flex min-h-11 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-950/60";

const labelClass =
    "mb-2 block text-sm font-semibold text-text-primary";

const helperClass =
    "mt-1.5 text-xs leading-5 text-text-muted";

function getErrorMessage(payload: unknown, fallback: string): string {
    if (
        payload &&
        typeof payload === "object" &&
        "message" in payload &&
        typeof (payload as Record<string, unknown>).message === "string"
    ) {
        return (payload as Record<string, string>).message;
    }

    return fallback;
}

function extractAbout(payload: unknown): ApiAbout | null {
    let candidate: unknown = payload;

    if (payload && typeof payload === "object") {
        const object = payload as Record<string, unknown>;

        if ("data" in object) {
            candidate = object.data;
        } else if ("about" in object) {
            candidate = object.about;
        }
    }

    if (!candidate || typeof candidate !== "object") {
        return null;
    }

    const record = candidate as Record<string, unknown>;

    if (typeof record.id !== "string" || !Array.isArray(record.stats)) {
        return null;
    }

    return candidate as ApiAbout;
}

function normalizeAbout(about: ApiAbout): AboutFormValues {
    return {
        badge: about.badge || DEFAULT_FORM.badge,
        titlePrefix: about.titlePrefix || DEFAULT_FORM.titlePrefix,
        titleHighlight: about.titleHighlight || DEFAULT_FORM.titleHighlight,
        description: about.description || DEFAULT_FORM.description,
        highlightTitle: about.highlightTitle || DEFAULT_FORM.highlightTitle,
        highlightDescription:
            about.highlightDescription || DEFAULT_FORM.highlightDescription,
        objectives: about.objectives || DEFAULT_OBJECTIVES,
        interests:
            Array.isArray(about.interests) && about.interests.length > 0
                ? about.interests
                : DEFAULT_INTERESTS,
        stats:
            about.stats.length > 0
                ? about.stats.map((stat, index) => ({
                    icon: ABOUT_STAT_ICONS.includes(
                        stat.icon as (typeof ABOUT_STAT_ICONS)[number]
                    )
                        ? (stat.icon as AboutStatValues["icon"])
                        : "Code2",
                    value: stat.value,
                    label: stat.label,
                    description: stat.description,
                    order: index,
                }))
                : [],
    };
}

function SectionHeading({
    icon: Icon,
    title,
    description,
}: {
    icon: LucideIcon;
    title: string;
    description: string;
}) {
    return (
        <CardHeader className="border-b border-gray-200 p-5 dark:border-gray-800 sm:p-6">
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={20} />
                </div>

                <div className="min-w-0">
                    <CardTitle className="text-base sm:text-lg">
                        {title}
                    </CardTitle>
                    <CardDescription className="mt-1 leading-5">
                        {description}
                    </CardDescription>
                </div>
            </div>
        </CardHeader>
    );
}

export default function AboutForm({ id }: { id?: string }) {
    const router = useRouter();

    const [aboutId, setAboutId] = useState<string | null>(null);
    const [form, setForm] = useState<AboutFormValues>(DEFAULT_FORM);
    const [loading, setLoading] = useState(() => Boolean(id));
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const fetchAboutData = useCallback(
        async (signal?: AbortSignal): Promise<ApiAbout | null> => {
            if (!id) return null;

            const response = await fetch(
                `/api/admin/about/${encodeURIComponent(id)}`,
                {
                    method: "GET",
                    cache: "no-store",
                    signal,
                }
            );

            const payload: unknown = await response.json().catch(() => null);

            if (response.status === 401) {
                router.replace(
                    `/login?callbackUrl=${encodeURIComponent(`/admin/about/${id}`)}`
                );
                return null;
            }

            if (!response.ok) {
                throw new Error(
                    getErrorMessage(
                        payload,
                        "Impossible de récupérer les données About."
                    )
                );
            }

            return extractAbout(payload);
        },
        [id, router]
    );

    useEffect(() => {
        if (!id) return;

        const controller = new AbortController();
        let isActive = true;

        const loadAboutData = async () => {
            try {
                const about = await fetchAboutData(controller.signal);

                if (!isActive) return;

                if (!about) {
                    setError("La section About demandée est introuvable.");
                    return;
                }

                setAboutId(about.id);
                setForm(normalizeAbout(about));
                setError(null);
            } catch (err: unknown) {
                if (!isActive || controller.signal.aborted) return;

                console.error("[AboutForm] Fetch error:", err);

                const message =
                    err instanceof Error
                        ? err.message
                        : "Une erreur est survenue lors du chargement.";

                setError(message);

                notifyAdmin("Chargement impossible", {
                    type: "error",
                    description: message,
                });
            } finally {
                if (isActive) setLoading(false);
            }
        };

        void loadAboutData();

        return () => {
            isActive = false;
            controller.abort();
        };
    }, [id, fetchAboutData]);

    const loadAbout = useCallback(async () => {
        if (!id) return;

        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const about = await fetchAboutData();

            if (!about) {
                throw new Error("La section About est introuvable.");
            }

            setAboutId(about.id);
            setForm(normalizeAbout(about));

            notifyAdmin("Section About actualisée", {
                type: "info",
                description: "Les données les plus récentes ont été chargées.",
            });
        } catch (err) {
            console.error("[AboutForm] Reload error:", err);

            const message =
                err instanceof Error
                    ? err.message
                    : "Une erreur est survenue lors du chargement.";

            setError(message);

            notifyAdmin("Actualisation impossible", {
                type: "error",
                description: message,
            });
        } finally {
            setLoading(false);
        }
    }, [fetchAboutData, id]);

    const updateField = (
        field: Exclude<keyof AboutFormValues, "stats" | "interests">,
        value: string
    ) => {
        setForm((current) => ({ ...current, [field]: value }));
        setError(null);
        setSuccess(null);
    };

    const updateStat = (
        index: number,
        field: EditableStatField,
        value: string
    ) => {
        setForm((current) => {
            const stats = [...current.stats];
            const stat = stats[index];

            if (!stat) return current;

            if (field === "icon") {
                stats[index] = {
                    ...stat,
                    icon: value as AboutStatValues["icon"],
                };
            } else {
                stats[index] = { ...stat, [field]: value };
            }

            return { ...current, stats };
        });

        setError(null);
        setSuccess(null);
    };

    const addStat = () => {
        if (form.stats.length >= 8) {
            const message =
                "Vous ne pouvez pas ajouter plus de 8 statistiques.";

            setError(message);

            notifyAdmin("Limite atteinte", {
                type: "warning",
                description: message,
            });

            return;
        }

        setForm((current) => ({
            ...current,
            stats: [
                ...current.stats,
                {
                    icon: "Code2",
                    value: "1+",
                    label: "Nouvelle statistique",
                    description: "Description de la statistique.",
                    order: current.stats.length,
                },
            ],
        }));

        setError(null);
        setSuccess(null);
    };

    // ✅ Suppression autorisée jusqu'à 0 (stats facultatives)
    const removeStat = (index: number) => {
        setForm((current) => ({
            ...current,
            stats: current.stats
                .filter((_, i) => i !== index)
                .map((stat, order) => ({ ...stat, order })),
        }));

        setError(null);
        setSuccess(null);
    };

    const moveStat = (index: number, direction: "up" | "down") => {
        const target = direction === "up" ? index - 1 : index + 1;

        if (target < 0 || target >= form.stats.length) return;

        setForm((current) => {
            const stats = [...current.stats];

            [stats[index], stats[target]] = [
                stats[target],
                stats[index],
            ];

            return {
                ...current,
                stats: stats.map((stat, order) => ({ ...stat, order })),
            };
        });

        setError(null);
        setSuccess(null);
    };

    // ---- Centres d'intérêt ----

    const updateInterest = (index: number, value: string) => {
        setForm((current) => {
            const interests = [...current.interests];
            interests[index] = value;
            return { ...current, interests };
        });

        setError(null);
        setSuccess(null);
    };

    const addInterest = () => {
        if (form.interests.length >= 10) {
            const message =
                "Vous ne pouvez pas ajouter plus de 10 centres d'intérêt.";

            setError(message);

            notifyAdmin("Limite atteinte", {
                type: "warning",
                description: message,
            });

            return;
        }

        setForm((current) => ({
            ...current,
            interests: [...current.interests, ""],
        }));

        setError(null);
        setSuccess(null);
    };

    const removeInterest = (index: number) => {
        if (form.interests.length <= 1) {
            const message =
                "Vous devez conserver au moins un centre d'intérêt.";

            setError(message);

            notifyAdmin("Action impossible", {
                type: "warning",
                description: message,
            });

            return;
        }

        setForm((current) => ({
            ...current,
            interests: current.interests.filter((_, i) => i !== index),
        }));

        setError(null);
        setSuccess(null);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError(null);
        setSuccess(null);

        const validation = aboutSchema.safeParse({
            ...form,
            stats: form.stats.map((stat, index) => ({
                ...stat,
                order: index,
            })),
        });

        if (!validation.success) {
            const messages = validation.error.issues.map((issue) => {
                const path = issue.path.join(".");
                return path ? `${path} : ${issue.message}` : issue.message;
            });

            const message = messages.join(" | ");

            setError(message);

            notifyAdmin("Vérification du formulaire", {
                type: "warning",
                description: message,
                duration: 6000,
            });

            return;
        }

        setSaving(true);

        try {
            const isEditing = Boolean(id);

            const response = await fetch(
                isEditing
                    ? `/api/admin/about/${encodeURIComponent(id!)}`
                    : "/api/admin/about",
                {
                    method: isEditing ? "PATCH" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(validation.data),
                }
            );

            const payload: unknown = await response.json().catch(() => null);

            if (response.status === 401) {
                const callbackUrl = isEditing
                    ? `/admin/about/${id}`
                    : "/admin/about/new";

                router.replace(
                    `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
                );

                return;
            }

            if (!response.ok) {
                throw new Error(
                    getErrorMessage(
                        payload,
                        isEditing
                            ? "Impossible de modifier la section About."
                            : "Impossible de créer la section About."
                    )
                );
            }

            const savedAbout = extractAbout(payload);

            if (!savedAbout) {
                throw new Error(
                    "La réponse du serveur ne contient pas les informations enregistrées."
                );
            }

            setAboutId(savedAbout.id);
            setForm(normalizeAbout(savedAbout));

            notifyAdmin(
                isEditing
                    ? "Section About modifiée"
                    : "Section About créée",
                {
                    type: "success",
                    description: isEditing
                        ? "Vos modifications ont été enregistrées avec succès."
                        : "La nouvelle section About a été créée avec succès.",
                }
            );

            if (!isEditing) {
                router.push(
                    `/admin/about/${encodeURIComponent(savedAbout.id)}`
                );
                router.refresh();
                return;
            }

            setSuccess("La section About a été modifiée avec succès.");
            router.refresh();
        } catch (err) {
            console.error("[AboutForm] Save error:", err);

            const message =
                err instanceof Error
                    ? err.message
                    : "Une erreur est survenue pendant l'enregistrement.";

            setError(message);

            notifyAdmin("Erreur d'enregistrement", {
                type: "error",
                description: message,
                duration: 6000,
            });
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!id || !aboutId) return;

        const confirmed = window.confirm(
            "Voulez-vous vraiment supprimer cette section About ? Cette action supprimera également ses statistiques."
        );

        if (!confirmed) return;

        setDeleting(true);
        setError(null);
        setSuccess(null);

        try {
            const response = await fetch(
                `/api/admin/about/${encodeURIComponent(id)}`,
                { method: "DELETE" }
            );

            const payload: unknown = await response.json().catch(() => null);

            if (response.status === 401) {
                router.replace(
                    `/login?callbackUrl=${encodeURIComponent(`/admin/about/${id}`)}`
                );
                return;
            }

            if (!response.ok) {
                throw new Error(
                    getErrorMessage(
                        payload,
                        "Impossible de supprimer la section About."
                    )
                );
            }

            notifyAdmin("Section About supprimée", {
                type: "success",
                description:
                    "La section et ses statistiques ont été supprimées avec succès.",
            });

            router.push("/admin/about");
            router.refresh();
        } catch (err) {
            console.error("[AboutForm] Delete error:", err);

            const message =
                err instanceof Error
                    ? err.message
                    : "Une erreur est survenue pendant la suppression.";

            setError(message);

            notifyAdmin("Erreur de suppression", {
                type: "error",
                description: message,
                duration: 6000,
            });
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="mx-auto flex min-h-100 w-full max-w-350 items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>

                    <div className="text-center">
                        <p className="font-semibold text-text-primary">
                            Chargement de la section About
                        </p>
                        <p className="mt-1 text-sm text-text-muted">
                            Récupération de vos informations...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-350 space-y-7 pb-10">
            <header className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900/60 sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href="/admin/about"
                        className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-primary"
                    >
                        <ArrowLeft size={16} />
                        Retour aux sections About
                    </Link>

                    {id && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => void loadAbout()}
                            disabled={saving || deleting || loading}
                            className="h-9 gap-2 rounded-xl"
                        >
                            <RefreshCw size={14} />
                            Actualiser
                        </Button>
                    )}
                </div>

                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Info size={23} />
                    </div>

                    <div className="min-w-0">
                        <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                            {id
                                ? "Modifier la section About"
                                : "Nouvelle section About"}
                        </h1>

                        <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
                            {id
                                ? "Mettez à jour votre présentation et vos statistiques."
                                : "Créez une nouvelle présentation pour votre portfolio."}
                        </p>
                    </div>
                </div>
            </header>

            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-500"
                >
                    <AlertCircle size={19} className="mt-0.5 shrink-0" />
                    <div className="min-w-0">
                        <p className="font-semibold">
                            Une erreur est survenue
                        </p>
                        <p className="mt-1 wrap-break-word">{error}</p>
                    </div>
                </div>
            )}

            {success && (
                <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-sm text-emerald-600 dark:text-emerald-400"
                >
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                    <p>{success}</p>
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="grid items-start gap-6 xl:grid-cols-3"
            >
                <div className="min-w-0 space-y-6 xl:col-span-2">
                    {/* ---------- Informations générales ---------- */}
                    <Card className={cardClass}>
                        <SectionHeading
                            icon={FileText}
                            title="Informations générales"
                            description="Configurez le badge, le titre et votre présentation."
                        />

                        <CardContent className="space-y-6 p-5 sm:p-6">
                            <div>
                                <label htmlFor="about-badge" className={labelClass}>
                                    Badge de présentation
                                </label>

                                <input
                                    id="about-badge"
                                    value={form.badge}
                                    onChange={(e) =>
                                        updateField("badge", e.target.value)
                                    }
                                    maxLength={50}
                                    placeholder="About Me"
                                    className={inputClass}
                                />

                                <p className={helperClass}>
                                    {form.badge.length}/50 caractères.
                                </p>
                            </div>

                            <div className="border-t border-gray-200 pt-6 dark:border-gray-800">
                                <div className="mb-5 flex items-center gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Sparkles size={18} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-bold text-text-primary">
                                            Titre principal
                                        </h3>
                                        <p className="text-xs text-text-muted">
                                            Composez votre titre avec deux parties.
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-5">
                                    <div>
                                        <label
                                            htmlFor="about-title-prefix"
                                            className={labelClass}
                                        >
                                            Première partie du titre
                                        </label>

                                        <textarea
                                            id="about-title-prefix"
                                            value={form.titlePrefix}
                                            onChange={(e) =>
                                                updateField("titlePrefix", e.target.value)
                                            }
                                            maxLength={200}
                                            rows={2}
                                            placeholder="Je suis passionnée par la création de "
                                            className={`${inputClass} resize-y`}
                                        />

                                        <p className={helperClass}>
                                            {form.titlePrefix.length}/200 caractères.
                                        </p>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="about-title-highlight"
                                            className={labelClass}
                                        >
                                            Texte mis en évidence
                                        </label>

                                        <input
                                            id="about-title-highlight"
                                            value={form.titleHighlight}
                                            onChange={(e) =>
                                                updateField("titleHighlight", e.target.value)
                                            }
                                            maxLength={100}
                                            placeholder="solutions digitales"
                                            className={inputClass}
                                        />

                                        <p className={helperClass}>
                                            Cette partie sera affichée avec la couleur principale.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                                    <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                                        <Info size={14} />
                                        Aperçu du titre
                                    </div>

                                    <p className="wrap-break-word text-xl font-bold leading-relaxed text-text-primary sm:text-2xl">
                                        {form.titlePrefix}
                                        {" "}
                                        <span className="text-primary">
                                            {form.titleHighlight}
                                        </span>
                                    </p>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 pt-6 dark:border-gray-800">
                                <label
                                    htmlFor="about-description"
                                    className={labelClass}
                                >
                                    Description de présentation
                                </label>

                                <textarea
                                    id="about-description"
                                    value={form.description}
                                    onChange={(e) =>
                                        updateField("description", e.target.value)
                                    }
                                    maxLength={2000}
                                    rows={7}
                                    placeholder="Présentez votre parcours, vos compétences et vos objectifs..."
                                    className={`${inputClass} resize-y`}
                                />

                                <div className="mt-2 flex flex-wrap justify-between gap-2">
                                    <p className={helperClass}>
                                        Présentez votre parcours et vos ambitions.
                                    </p>
                                    <span className="text-xs tabular-nums text-text-muted">
                                        {form.description.length}/2000
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* ---------- Encadré de mise en avant ---------- */}
                    <Card className={cardClass}>
                        <SectionHeading
                            icon={Lightbulb}
                            title="Encadré de mise en avant"
                            description="Personnalisez le bloc qui valorise votre personnalité."
                        />

                        <CardContent className="space-y-5 p-5 sm:p-6">
                            <div>
                                <label
                                    htmlFor="about-highlight-title"
                                    className={labelClass}
                                >
                                    Titre de l&apos;encadré
                                </label>

                                <input
                                    id="about-highlight-title"
                                    value={form.highlightTitle}
                                    onChange={(e) =>
                                        updateField("highlightTitle", e.target.value)
                                    }
                                    maxLength={100}
                                    placeholder="Toujours prête à apprendre"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="about-highlight-description"
                                    className={labelClass}
                                >
                                    Description de l&apos;encadré
                                </label>

                                <textarea
                                    id="about-highlight-description"
                                    value={form.highlightDescription}
                                    onChange={(e) =>
                                        updateField("highlightDescription", e.target.value)
                                    }
                                    maxLength={250}
                                    rows={3}
                                    placeholder="Curiosité, créativité et amélioration continue."
                                    className={`${inputClass} resize-y`}
                                />

                                <p className={helperClass}>
                                    {form.highlightDescription.length}/250 caractères.
                                </p>
                            </div>

                            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                                <div className="flex items-start gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Lightbulb size={22} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="wrap-break-word font-bold text-text-primary">
                                            {form.highlightTitle || "Titre de l'encadré"}
                                        </p>

                                        <p className="mt-1 wrap-break-word text-sm leading-6 text-text-secondary">
                                            {form.highlightDescription || "Description de l'encadré"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* ---------- Objectifs & centres d'intérêt ---------- */}
                    <Card className={cardClass}>
                        <SectionHeading
                            icon={Target}
                            title="Objectifs & centres d'intérêt"
                            description="Présentez vos objectifs professionnels et vos domaines d'intérêt."
                        />

                        <CardContent className="space-y-6 p-5 sm:p-6">
                            <div>
                                <label
                                    htmlFor="about-objectives"
                                    className={labelClass}
                                >
                                    Mes objectifs
                                </label>

                                <textarea
                                    id="about-objectives"
                                    value={form.objectives}
                                    onChange={(e) =>
                                        updateField("objectives", e.target.value)
                                    }
                                    maxLength={1000}
                                    rows={4}
                                    placeholder="Développer mes compétences techniques, acquérir de l'expérience professionnelle et participer à des projets numériques à forte valeur ajoutée."
                                    className={`${inputClass} resize-y`}
                                />

                                <div className="mt-2 flex flex-wrap justify-between gap-2">
                                    <p className={helperClass}>
                                        Décrivez vos objectifs professionnels.
                                    </p>
                                    <span className="text-xs tabular-nums text-text-muted">
                                        {form.objectives.length}/1000
                                    </span>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 pt-6 dark:border-gray-800">
                                <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                    <div>
                                        <h3 className="text-sm font-bold text-text-primary">
                                            Mes centres d&apos;intérêt
                                        </h3>

                                        <p className="mt-1 text-xs text-text-muted">
                                            Ajoutez jusqu&apos;à 10 centres d&apos;intérêt.
                                        </p>
                                    </div>

                                    <Button
                                        type="button"
                                        onClick={addInterest}
                                        disabled={form.interests.length >= 10}
                                        className="h-10 gap-2 rounded-xl"
                                    >
                                        <Plus size={16} />
                                        Ajouter un centre d&apos;intérêt
                                    </Button>
                                </div>

                                <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white/70 p-3 dark:border-gray-800 dark:bg-gray-950/40">
                                    <p className="text-xs text-text-muted">
                                        Nombre de centres d&apos;intérêt
                                    </p>

                                    <span className="shrink-0 rounded-lg bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                                        {form.interests.length} / 10
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    {form.interests.map((interest, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-2"
                                        >
                                            <input
                                                value={interest}
                                                onChange={(e) =>
                                                    updateInterest(index, e.target.value)
                                                }
                                                maxLength={120}
                                                placeholder="Centre d'intérêt"
                                                className={inputClass}
                                            />

                                            <button
                                                type="button"
                                                onClick={() => removeInterest(index)}
                                                disabled={form.interests.length <= 1}
                                                aria-label="Supprimer ce centre d'intérêt"
                                                className="shrink-0 rounded-lg p-2 text-red-500 transition-colors hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-30"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* ---------- Statistiques (facultatives) ---------- */}
                    <Card className={cardClass}>
                        <SectionHeading
                            icon={Layers}
                            title="Statistiques (facultatif)"
                            description="Ajoutez des chiffres pour mettre en avant votre profil. Vous pouvez laisser cette section vide."
                        />

                        <CardContent className="space-y-5 p-5 sm:p-6">
                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                <div>
                                    <p className="text-sm font-semibold text-text-primary">
                                        Vos statistiques
                                    </p>
                                    <p className="mt-1 text-xs text-text-muted">
                                        Ajoutez jusqu&apos;à 8 éléments (facultatif).
                                    </p>
                                </div>

                                <Button
                                    type="button"
                                    onClick={addStat}
                                    disabled={form.stats.length >= 8}
                                    className="h-10 gap-2 rounded-xl"
                                >
                                    <Plus size={16} />
                                    Ajouter une statistique
                                </Button>
                            </div>

                            <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white/70 p-4 dark:border-gray-800 dark:bg-gray-950/40">
                                <div>
                                    <p className="text-sm font-semibold text-text-primary">
                                        Statistiques configurées
                                    </p>
                                    <p className="mt-1 text-xs text-text-muted">
                                        Nombre d&apos;éléments dans votre présentation.
                                    </p>
                                </div>

                                <span className="shrink-0 rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-bold text-primary">
                                    {form.stats.length} / 8
                                </span>
                            </div>

                            {form.stats.length === 0 ? (
                                <div className="rounded-xl border border-dashed border-gray-300 bg-white/60 p-6 text-center text-sm text-text-muted dark:border-gray-700 dark:bg-gray-950/40">
                                    Aucune statistique configurée. Cette section est facultative.
                                </div>
                            ) : (
                                <div className="space-y-5">
                                    {form.stats.map((stat, index) => {
                                        const StatIcon =
                                            STAT_ICON_COMPONENTS[stat.icon] ?? Code2;

                                        return (
                                            <div
                                                key={`${index}-${stat.icon}`}
                                                className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100/80 dark:border-gray-800 dark:bg-gray-950/50"
                                            >
                                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-4 dark:border-gray-800">
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                                            <StatIcon size={20} />
                                                        </div>

                                                        <div className="min-w-0">
                                                            <p className="text-sm font-bold text-text-primary">
                                                                Statistique {index + 1}
                                                            </p>
                                                            <p className="text-xs text-text-muted">
                                                                Position {index + 1}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-1">
                                                        <button
                                                            type="button"
                                                            onClick={() => moveStat(index, "up")}
                                                            disabled={index === 0}
                                                            aria-label="Déplacer vers le haut"
                                                            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-white hover:text-primary disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-gray-800"
                                                        >
                                                            <ArrowUp size={17} />
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() => moveStat(index, "down")}
                                                            disabled={index === form.stats.length - 1}
                                                            aria-label="Déplacer vers le bas"
                                                            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-white hover:text-primary disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-gray-800"
                                                        >
                                                            <ArrowDown size={17} />
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() => removeStat(index)}
                                                            aria-label="Supprimer cette statistique"
                                                            className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-500/10"
                                                        >
                                                            <Trash2 size={17} />
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="space-y-5 p-4">
                                                    <div>
                                                        <label
                                                            htmlFor={`stat-icon-${index}`}
                                                            className={labelClass}
                                                        >
                                                            Icône
                                                        </label>

                                                        <select
                                                            id={`stat-icon-${index}`}
                                                            value={stat.icon}
                                                            onChange={(e) =>
                                                                updateStat(index, "icon", e.target.value)
                                                            }
                                                            className={inputClass}
                                                        >
                                                            {ABOUT_STAT_ICONS.map((icon) => (
                                                                <option key={icon} value={icon}>
                                                                    {icon}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    <div className="grid gap-5 sm:grid-cols-2">
                                                        <div>
                                                            <label
                                                                htmlFor={`stat-value-${index}`}
                                                                className={labelClass}
                                                            >
                                                                Valeur
                                                            </label>

                                                            <input
                                                                id={`stat-value-${index}`}
                                                                value={stat.value}
                                                                onChange={(e) =>
                                                                    updateStat(index, "value", e.target.value)
                                                                }
                                                                maxLength={30}
                                                                placeholder="5+"
                                                                className={inputClass}
                                                            />
                                                        </div>

                                                        <div>
                                                            <label
                                                                htmlFor={`stat-label-${index}`}
                                                                className={labelClass}
                                                            >
                                                                Intitulé
                                                            </label>

                                                            <input
                                                                id={`stat-label-${index}`}
                                                                value={stat.label}
                                                                onChange={(e) =>
                                                                    updateStat(index, "label", e.target.value)
                                                                }
                                                                maxLength={80}
                                                                placeholder="Projets réalisés"
                                                                className={inputClass}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <label
                                                            htmlFor={`stat-description-${index}`}
                                                            className={labelClass}
                                                        >
                                                            Description
                                                        </label>

                                                        <textarea
                                                            id={`stat-description-${index}`}
                                                            value={stat.description}
                                                            onChange={(e) =>
                                                                updateStat(index, "description", e.target.value)
                                                            }
                                                            maxLength={180}
                                                            rows={2}
                                                            placeholder="Description de cette statistique."
                                                            className={`${inputClass} resize-y`}
                                                        />
                                                    </div>

                                                    <div className="rounded-xl border border-primary/15 bg-primary/5 p-4">
                                                        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                                                            <Info size={14} />
                                                            Aperçu
                                                        </div>

                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                                                <StatIcon size={21} />
                                                            </div>

                                                            <div className="min-w-0">
                                                                <p className="wrap-break-word font-bold text-text-primary">
                                                                    {stat.value || "—"}{" "}
                                                                    <span className="font-medium">
                                                                        {stat.label || "Intitulé"}
                                                                    </span>
                                                                </p>

                                                                <p className="mt-1 wrap-break-word text-xs leading-5 text-text-secondary">
                                                                    {stat.description || "Description"}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <aside className="min-w-0 space-y-6 xl:sticky xl:top-6">
                    <Card className={cardClass}>
                        <CardHeader className="border-b border-gray-200 p-5 dark:border-gray-800">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <Star size={18} />
                                </div>

                                <div className="min-w-0">
                                    <CardTitle className="text-base">
                                        Aperçu global
                                    </CardTitle>
                                    <CardDescription className="mt-1">
                                        Résumé de votre section About.
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-5 p-5">
                            <div className="rounded-xl border border-gray-200 bg-white/80 p-4 dark:border-gray-800 dark:bg-gray-950/50">
                                <span className="inline-flex max-w-full rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                    <span className="truncate">
                                        {form.badge || "About Me"}
                                    </span>
                                </span>

                                <h3 className="mt-4 wrap-break-word text-lg font-bold leading-relaxed text-text-primary">
                                    {form.titlePrefix}
                                    {" "}
                                    <span className="text-primary">
                                        {form.titleHighlight}
                                    </span>
                                </h3>

                                <p className="mt-3 line-clamp-5 text-xs leading-6 text-text-secondary">
                                    {form.description}
                                </p>

                                <div className="mt-4 space-y-3 border-t border-gray-200 pt-3 dark:border-gray-800">
                                    <div>
                                        <p className="text-xs font-semibold text-text-primary">
                                            Objectifs
                                        </p>
                                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-text-secondary">
                                            {form.objectives || "—"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-semibold text-text-primary">
                                            Centres d&apos;intérêt
                                        </p>
                                        <div className="mt-1.5 flex flex-wrap gap-1">
                                            {form.interests.slice(0, 4).map((interest, i) => (
                                                <span
                                                    key={i}
                                                    className="inline-block max-w-full truncate rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[11px] text-primary"
                                                >
                                                    {interest || "—"}
                                                </span>
                                            ))}
                                            {form.interests.length > 4 && (
                                                <span className="text-[11px] text-text-muted">
                                                    +{form.interests.length - 4}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {form.stats.length > 0 && (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-sm font-semibold text-text-primary">
                                            Statistiques
                                        </p>
                                        <span className="text-xs text-text-muted">
                                            {form.stats.length} élément(s)
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        {form.stats.map((stat, index) => {
                                            const Icon =
                                                STAT_ICON_COMPONENTS[stat.icon] ?? Code2;

                                            return (
                                                <div
                                                    key={`${index}-preview`}
                                                    className="min-w-0 rounded-xl border border-gray-200 bg-white/80 p-3 dark:border-gray-800 dark:bg-gray-950/50"
                                                >
                                                    <Icon
                                                        size={17}
                                                        className="mb-2 text-primary"
                                                    />

                                                    <p className="wrap-break-word text-lg font-bold text-text-primary">
                                                        {stat.value || "—"}
                                                    </p>

                                                    <p className="mt-1 line-clamp-2 text-xs leading-4 text-text-secondary">
                                                        {stat.label || "Intitulé"}
                                                    </p>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className={cardClass}>
                        <CardHeader className="border-b border-gray-200 p-5 dark:border-gray-800">
                            <CardTitle className="text-base">
                                État du formulaire
                            </CardTitle>
                            <CardDescription>
                                Vérifiez les informations avant l&apos;enregistrement.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4 p-5">
                            <div className="flex items-center justify-between gap-3 text-sm">
                                <span className="text-text-secondary">
                                    Type d&apos;action
                                </span>
                                <span className="font-semibold text-text-primary">
                                    {id ? "Modification" : "Création"}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 text-sm">
                                <span className="text-text-secondary">
                                    Statistiques
                                </span>
                                <span className="font-semibold text-text-primary">
                                    {form.stats.length}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 text-sm">
                                <span className="text-text-secondary">
                                    Centres d&apos;intérêt
                                </span>
                                <span className="font-semibold text-text-primary">
                                    {form.interests.length}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 text-sm">
                                <span className="text-text-secondary">
                                    Description
                                </span>
                                <span className="font-semibold tabular-nums text-text-primary">
                                    {form.description.length}/2000
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 text-sm">
                                <span className="text-text-secondary">
                                    Base de données
                                </span>
                                <span
                                    className={`font-semibold ${aboutId
                                        ? "text-emerald-500"
                                        : "text-amber-500"
                                        }`}
                                >
                                    {aboutId ? "Enregistrée" : "Non créée"}
                                </span>
                            </div>

                            <div className="border-t border-gray-200 pt-4 dark:border-gray-800">
                                <div className="mb-4 flex items-start gap-2 rounded-xl bg-white/70 p-3 text-xs leading-5 text-text-muted dark:bg-gray-950/40">
                                    <Hash size={14} className="mt-0.5 shrink-0" />
                                    Les champs doivent respecter les règles de validation.
                                </div>

                                <Button
                                    type="submit"
                                    disabled={saving || deleting}
                                    className="h-12 w-full gap-2 rounded-xl font-semibold"
                                >
                                    {saving ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Enregistrement...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={17} />
                                            {id
                                                ? "Enregistrer les modifications"
                                                : "Créer la section About"}
                                        </>
                                    )}
                                </Button>

                                {id && aboutId && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => void handleDelete()}
                                        disabled={saving || deleting}
                                        className="mt-3 h-11 w-full gap-2 rounded-xl border-red-500/30 text-red-500 hover:bg-red-500/5 hover:text-red-500"
                                    >
                                        {deleting ? (
                                            <Loader2
                                                size={16}
                                                className="animate-spin"
                                            />
                                        ) : (
                                            <Trash2 size={16} />
                                        )}
                                        {deleting
                                            ? "Suppression..."
                                            : "Supprimer la section"}
                                    </Button>
                                )}

                                <Link
                                    href="/admin/about"
                                    className="mt-3 flex h-11 items-center justify-center rounded-xl border border-gray-200 bg-white/70 text-sm font-medium text-text-secondary transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary dark:border-gray-800 dark:bg-gray-950/40"
                                >
                                    Annuler
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
                        <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Info size={18} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-text-primary">
                                    Conseil
                                </p>
                                <p className="mt-1 text-xs leading-5 text-text-secondary">
                                    Utilisez des descriptions courtes et des statistiques pertinentes pour rendre votre présentation plus claire et professionnelle.
                                </p>
                            </div>
                        </div>
                    </div>
                </aside>
            </form>
        </div>
    );
}