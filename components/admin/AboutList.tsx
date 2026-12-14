"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Plus,
    Info,
    Pencil,
    Trash2,
    RefreshCw,
    Loader2,
    AlertCircle,
    CheckCircle2,
    CalendarDays,
    FileText,
    ArrowRight,
} from "lucide-react";

import { notifyAdmin } from "@/lib/admin-notifications";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

type AboutItem = {
    id: string;
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    highlightTitle: string;
    highlightDescription: string;
    createdAt?: string;
    updatedAt?: string;
    stats: Array<{
        id?: string;
        icon: string;
        value: string;
        label: string;
        description: string;
        order: number;
    }>;
};

function getMessage(payload: unknown, fallback: string): string {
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

const cardClass =
    "border-gray-200 bg-gray-50 shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900/60";

const primaryLinkClass =
    "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

export default function AboutList() {
    const router = useRouter();

    const [items, setItems] = useState<AboutItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const fetchAbout = useCallback(async (signal?: AbortSignal) => {
        const response = await fetch("/api/admin/about", {
            method: "GET",
            cache: "no-store",
            signal,
        });

        const payload: unknown = await response.json().catch(() => null);

        if (response.status === 401) {
            router.replace(
                `/login?callbackUrl=${encodeURIComponent("/admin/about")}`
            );

            return [];
        }

        if (!response.ok) {
            throw new Error(
                getMessage(
                    payload,
                    "Impossible de récupérer les sections About."
                )
            );
        }

        if (
            payload &&
            typeof payload === "object" &&
            "data" in payload &&
            Array.isArray((payload as { data: unknown }).data)
        ) {
            return (payload as { data: AboutItem[] }).data;
        }

        return [];
    }, [router]);

    const loadAbout = useCallback(async () => {
        setRefreshing(true);
        setError(null);
        setSuccess(null);

        try {
            const data = await fetchAbout();

            setItems(data);
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Une erreur est survenue.";

            setError(message);

            notifyAdmin("Actualisation impossible", {
                type: "error",
                description: message,
            });
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [fetchAbout]);

    useEffect(() => {
        const controller = new AbortController();
        let active = true;

        const load = async () => {
            try {
                const data = await fetchAbout(controller.signal);

                if (active) {
                    setItems(data);
                }
            } catch (err: unknown) {
                if (!active || controller.signal.aborted) return;

                const message =
                    err instanceof Error
                        ? err.message
                        : "Impossible de charger les sections About.";

                setError(message);

                notifyAdmin("Chargement impossible", {
                    type: "error",
                    description: message,
                });
            } finally {
                if (active) setLoading(false);
            }
        };

        void load();

        return () => {
            active = false;
            controller.abort();
        };
    }, [fetchAbout]);

    const handleDelete = async (id: string) => {
        const confirmed = window.confirm(
            "Voulez-vous vraiment supprimer cette section About ? Cette action supprimera également ses statistiques."
        );

        if (!confirmed) return;

        setDeletingId(id);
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
                    `/login?callbackUrl=${encodeURIComponent("/admin/about")}`
                );
                return;
            }

            if (!response.ok) {
                throw new Error(
                    getMessage(
                        payload,
                        "Impossible de supprimer cette section."
                    )
                );
            }

            setItems((current) =>
                current.filter((item) => item.id !== id)
            );

            setSuccess("La section About a été supprimée avec succès.");

            notifyAdmin("Section About supprimée", {
                type: "success",
                description:
                    "La section et ses statistiques ont été supprimées avec succès.",
            });

            router.refresh();
        } catch (err) {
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
            setDeletingId(null);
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
                            Chargement des sections About...
                        </p>
                        <p className="mt-1 text-sm text-text-muted">
                            Récupération de vos données.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    const totalStats = items.reduce(
        (total, item) => total + (item.stats?.length ?? 0),
        0
    );

    return (
        <div className="mx-auto w-full max-w-350 space-y-7 pb-10">
            <header className="flex flex-col justify-between gap-5 rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900/60 sm:p-6 lg:flex-row lg:items-center">
                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Info size={23} />
                    </div>

                    <div className="min-w-0">
                        <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                            Gestion About
                        </h1>

                        <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
                            Créez, modifiez et organisez les sections de présentation de votre portfolio.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => void loadAbout()}
                        disabled={refreshing}
                        className="h-10 gap-2 rounded-xl"
                    >
                        <RefreshCw
                            size={16}
                            className={refreshing ? "animate-spin" : ""}
                        />
                        Actualiser
                    </Button>

                    <Link
                        href="/admin/about/new"
                        className={primaryLinkClass}
                    >
                        <Plus size={17} />
                        Nouvelle section
                    </Link>
                </div>
            </header>

            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-500"
                >
                    <AlertCircle size={19} className="mt-0.5 shrink-0" />
                    <p className="min-w-0 wrap-break-word">{error}</p>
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

            <section aria-label="Résumé des sections About">
                <div className="mb-4">
                    <h2 className="text-base font-bold text-text-primary">
                        Vue d&apos;ensemble
                    </h2>

                    <p className="mt-1 text-sm text-text-secondary">
                        Résumé du contenu actuellement enregistré.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <Card className={cardClass}>
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <FileText size={21} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm text-text-secondary">
                                    Sections enregistrées
                                </p>

                                <p className="mt-1 text-2xl font-bold tabular-nums text-text-primary">
                                    {items.length}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className={cardClass}>
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Info size={21} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm text-text-secondary">
                                    Statistiques configurées
                                </p>

                                <p className="mt-1 text-2xl font-bold tabular-nums text-text-primary">
                                    {totalStats}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className={cardClass}>
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <CalendarDays size={21} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm text-text-secondary">
                                    État du contenu
                                </p>

                                <p className="mt-1 text-lg font-bold text-text-primary">
                                    {items.length > 0 ? "Disponible" : "Vide"}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            <section className="space-y-4">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="text-base font-bold text-text-primary">
                            Vos sections About
                        </h2>

                        <p className="mt-1 text-sm text-text-secondary">
                            {items.length} section(s) disponible(s).
                        </p>
                    </div>
                </div>

                {items.length === 0 ? (
                    <Card className={cardClass}>
                        <CardContent className="flex flex-col items-center px-6 py-16 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                <Info size={30} />
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-text-primary">
                                Aucune section About
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-6 text-text-secondary">
                                Commencez par créer une section pour présenter votre parcours, vos compétences et vos statistiques.
                            </p>

                            <Link
                                href="/admin/about/new"
                                className={`${primaryLinkClass} mt-6`}
                            >
                                <Plus size={17} />
                                Créer une section
                            </Link>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid items-start gap-5 xl:grid-cols-2">
                        {items.map((item) => {
                            const isDeleting = deletingId === item.id;
                            const isAnyDeleting = deletingId !== null;

                            return (
                                <Card
                                    key={item.id}
                                    className={`${cardClass} overflow-hidden`}
                                >
                                    <CardHeader className="border-b border-gray-200 p-5 dark:border-gray-800 sm:p-6">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="min-w-0 flex-1">
                                                <span className="inline-flex max-w-full rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                                    <span className="truncate">
                                                        {item.badge || "About"}
                                                    </span>
                                                </span>

                                                <CardTitle className="mt-3 wrap-break-word text-lg leading-relaxed text-text-primary">
                                                    {item.titlePrefix}
                                                    {" "}
                                                    <span className="text-primary">
                                                        {item.titleHighlight}
                                                    </span>
                                                </CardTitle>

                                                <CardDescription className="mt-2 line-clamp-3 leading-6">
                                                    {item.description}
                                                </CardDescription>
                                            </div>

                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                                <Info size={21} />
                                            </div>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="space-y-5 p-5 sm:p-6">
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="min-w-0 rounded-xl border border-gray-200 bg-white/70 p-3 dark:border-gray-800 dark:bg-gray-950/40">
                                                <p className="text-xs text-text-muted">
                                                    Identifiant
                                                </p>

                                                <p className="mt-1 truncate font-mono text-xs text-text-secondary">
                                                    {item.id}
                                                </p>
                                            </div>

                                            <div className="rounded-xl border border-gray-200 bg-white/70 p-3 dark:border-gray-800 dark:bg-gray-950/40">
                                                <p className="text-xs text-text-muted">
                                                    Statistiques
                                                </p>

                                                <p className="mt-1 text-sm font-bold text-text-primary">
                                                    {item.stats?.length ?? 0}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="rounded-xl border border-gray-200 bg-white/70 p-4 dark:border-gray-800 dark:bg-gray-950/40">
                                            <div className="mb-2 flex items-center gap-2">
                                                <span className="h-2 w-2 rounded-full bg-primary" />

                                                <p className="text-xs font-bold uppercase tracking-wide text-text-muted">
                                                    Mise en avant
                                                </p>
                                            </div>

                                            <p className="wrap-break-word text-sm font-semibold text-text-primary">
                                                {item.highlightTitle}
                                            </p>

                                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-text-secondary">
                                                {item.highlightDescription}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 gap-3 border-t border-gray-200 pt-5 dark:border-gray-800 sm:grid-cols-2">
                                            <Link
                                                href={`/admin/about/${encodeURIComponent(item.id)}`}
                                                aria-label={`Modifier la section ${item.badge || "About"}`}
                                                className="group inline-flex h-11 w-full min-w-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:translate-y-0"
                                            >
                                                <Pencil
                                                    size={16}
                                                    className="shrink-0 transition-transform duration-200 group-hover:-rotate-6"
                                                />

                                                <span>Modifier</span>

                                                <ArrowRight
                                                    size={15}
                                                    className="ml-auto shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                                                />
                                            </Link>

                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => void handleDelete(item.id)}
                                                disabled={isAnyDeleting}
                                                aria-busy={isDeleting}
                                                className="group h-11 w-full min-w-0 gap-2 rounded-xl border border-red-200 bg-red-50 px-4 text-sm font-semibold text-red-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 hover:text-red-700 hover:shadow-md focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-900/60 dark:bg-red-950/20 dark:text-red-400 dark:hover:border-red-800 dark:hover:bg-red-950/50 dark:hover:text-red-300"
                                            >
                                                {isDeleting ? (
                                                    <Loader2
                                                        size={16}
                                                        className="shrink-0 animate-spin"
                                                    />
                                                ) : (
                                                    <Trash2
                                                        size={16}
                                                        className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                                                    />
                                                )}

                                                <span>
                                                    {isDeleting
                                                        ? "Suppression..."
                                                        : "Supprimer"}
                                                </span>
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}