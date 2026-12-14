"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
    ArrowRight,
    ArrowUpRight,
    Award,
    Briefcase,
    Code2,
    Database,
    Globe,
    GraduationCap,
    Layers,
    Lightbulb,
    Monitor,
    Rocket,
    Smartphone,
    Sparkles,
    Target,
    Users,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import FadeIn from "@/components/animations/FadeIn";

import {
    StaggerGroup,
    StaggerItem,
} from "@/components/animations/StaggerGroup";

interface AboutStat {
    id?: string;
    icon: string;
    value: string;
    label: string;
    description: string;
    order?: number;
}

interface AboutContent {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    highlightTitle: string;
    highlightDescription: string;
    objectives: string;
    interests: string[];
    stats: AboutStat[];
}

const statIcons: Record<string, LucideIcon> = {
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

function AboutLoading() {
    return (
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-12 lg:gap-20 lg:px-10">
            <div className="animate-pulse space-y-5">
                <div className="h-7 w-36 rounded-full bg-text-secondary/10" />
                <div className="h-12 max-w-lg rounded-xl bg-text-secondary/10" />
                <div className="h-5 max-w-xl rounded-lg bg-text-secondary/10" />
                <div className="h-5 max-w-md rounded-lg bg-text-secondary/10" />
                <div className="h-11 w-40 rounded-xl bg-text-secondary/10" />
            </div>

            <div className="grid grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-48 rounded-3xl border border-border bg-bg-card"
                    />
                ))}
            </div>
        </div>
    );
}

function AboutError() {
    return (
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
            <div className="rounded-3xl border border-red-500/20 bg-bg-card p-10 text-center">
                <Sparkles className="mx-auto h-10 w-10 text-red-500/70" />

                <h3 className="mt-4 font-display text-lg font-bold text-text-primary">
                    Impossible de charger la section À propos
                </h3>

                <p className="mt-2 text-sm leading-7 text-text-secondary">
                    Une erreur est survenue lors de la récupération des
                    données. Veuillez réessayer ultérieurement.
                </p>
            </div>
        </div>
    );
}

function AboutEmpty() {
    return (
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
            <div className="rounded-3xl border border-border bg-bg-card p-10 text-center">
                <Sparkles className="mx-auto h-10 w-10 text-primary/50" />

                <h3 className="mt-4 font-display text-lg font-bold text-text-primary">
                    Aucune section À propos
                </h3>

                <p className="mt-2 text-sm leading-7 text-text-secondary">
                    La section À propos sera affichée ici dès
                    qu&apos;elle sera enregistrée depuis
                    l&apos;administration.
                </p>
            </div>
        </div>
    );
}

export default function About() {
    const [about, setAbout] = useState<AboutContent | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        const loadAbout = async () => {
            try {
                const response = await fetch("/api/about", {
                    method: "GET",
                    cache: "no-store",
                    signal: controller.signal,
                });

                if (response.status === 404) {
                    setAbout(null);
                    setHasError(false);
                    return;
                }

                if (!response.ok) {
                    throw new Error(
                        `Erreur API About : ${response.status} ${response.statusText}`,
                    );
                }

                const data = (await response.json()) as AboutContent | null;

                if (!data || !Array.isArray(data.stats)) {
                    setAbout(null);
                    return;
                }

                setAbout({
                    ...data,
                    objectives:
                        typeof data.objectives === "string"
                            ? data.objectives
                            : "",
                    interests: Array.isArray(data.interests)
                        ? data.interests
                        : [],
                });
                setHasError(false);
            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name === "AbortError"
                ) {
                    return;
                }

                console.error("[About] Erreur de chargement :", error);
                setAbout(null);
                setHasError(true);
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        void loadAbout();

        return () => {
            controller.abort();
        };
    }, []);

    return (
        <section
            id="about"
            className="relative isolate scroll-mt-20 overflow-hidden py-20 md:py-28 lg:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-accent-blue/10 blur-[120px]"
            />

            {isLoading ? (
                <AboutLoading />
            ) : hasError ? (
                <AboutError />
            ) : !about ? (
                <AboutEmpty />
            ) : (
                <>
                    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-12 lg:gap-20 lg:px-10">
                        <FadeIn direction="right">
                            <div className="relative text-center md:text-left">
                                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
                                    <Sparkles className="h-4 w-4 text-primary" />

                                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs">
                                        {about.badge}
                                    </span>
                                </div>

                                <h2 className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-text-primary sm:text-4xl lg:text-[3.25rem]">
                                    {about.titlePrefix}{" "}

                                    <span className="bg-linear-to-r from-primary to-accent-blue bg-clip-text text-transparent">
                                        {about.titleHighlight}
                                    </span>
                                </h2>

                                <p className="mx-auto mt-7 max-w-2xl whitespace-pre-line text-sm leading-8 text-text-secondary sm:text-base sm:leading-9 md:mx-0">
                                    {about.description}
                                </p>

                                <div className="mx-auto mt-8 flex max-w-md items-center gap-3 rounded-2xl border border-border/70 bg-bg-card/70 p-4 text-left shadow-sm backdrop-blur-sm md:mx-0">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Rocket className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-text-primary">
                                            {about.highlightTitle}
                                        </p>

                                        <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                                            {about.highlightDescription}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-9 flex justify-center md:justify-start">
                                    <Link href="/contact">
                                        <Button
                                            size="lg"
                                            className="group h-12 gap-3 rounded-xl px-6 text-sm font-semibold shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/30"
                                        >
                                            En savoir plus

                                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </FadeIn>

                        {about.stats.length > 0 && (
                            <StaggerGroup className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5">
                                {about.stats.map((stat, index) => {
                                    const Icon = statIcons[stat.icon] ?? Code2;

                                    return (
                                        <StaggerItem key={stat.id ?? `${stat.label}-${index}`}>
                                            <div className="group relative flex h-full min-h-47.5 flex-col overflow-hidden rounded-3xl border border-border/70 bg-bg-card/80 p-5 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-6">
                                                <div
                                                    aria-hidden="true"
                                                    className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 blur-3xl transition-opacity duration-500 group-hover:bg-primary/15"
                                                />

                                                <div className="relative flex items-start justify-between gap-3">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/10 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                                                        <Icon className="h-5 w-5" />
                                                    </div>

                                                    <ArrowUpRight className="h-4 w-4 text-text-secondary/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                                                </div>

                                                <div className="relative mt-6">
                                                    <p className="font-display text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">
                                                        {stat.value}
                                                    </p>

                                                    <p className="mt-2 text-sm font-bold text-text-primary">
                                                        {stat.label}
                                                    </p>

                                                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                                                        {stat.description}
                                                    </p>
                                                </div>

                                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-primary to-accent-blue transition-all duration-500 group-hover:w-full" />
                                            </div>
                                        </StaggerItem>
                                    );
                                })}
                            </StaggerGroup>
                        )}
                    </div>

                    {(about.objectives || about.interests.length > 0) && (
                        <div className="mx-auto mt-16 grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
                            {about.objectives && (
                                <FadeIn direction="up">
                                    <div className="group relative h-full overflow-hidden rounded-3xl border border-border/70 bg-bg-card/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-7">
                                        <div
                                            aria-hidden="true"
                                            className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 blur-3xl transition-opacity duration-500 group-hover:bg-primary/15"
                                        />

                                        <div className="relative">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                                                    <Target className="h-5 w-5" />
                                                </div>

                                                <h3 className="font-display text-lg font-bold text-text-primary sm:text-xl">
                                                    Mes objectifs
                                                </h3>
                                            </div>

                                            <p className="mt-5 whitespace-pre-line text-sm leading-8 text-text-secondary sm:text-base">
                                                {about.objectives}
                                            </p>
                                        </div>

                                        <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-primary to-accent-blue transition-all duration-500 group-hover:w-full" />
                                    </div>
                                </FadeIn>
                            )}

                            {about.interests.length > 0 && (
                                <FadeIn direction="up" delay={0.1}>
                                    <div className="group relative h-full overflow-hidden rounded-3xl border border-border/70 bg-bg-card/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-7">
                                        <div
                                            aria-hidden="true"
                                            className="absolute -left-12 -bottom-12 h-32 w-32 rounded-full bg-accent-blue/5 blur-3xl transition-opacity duration-500 group-hover:bg-accent-blue/15"
                                        />

                                        <div className="relative">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                                                    <Lightbulb className="h-5 w-5" />
                                                </div>

                                                <h3 className="font-display text-lg font-bold text-text-primary sm:text-xl">
                                                    Mes centres d&apos;intérêt
                                                </h3>
                                            </div>

                                            <ul className="mt-5 space-y-3">
                                                {about.interests.map((interest, index) => (
                                                    <li
                                                        key={`${interest}-${index}`}
                                                        className="flex items-start gap-3 text-sm leading-7 text-text-secondary sm:text-base"
                                                    >
                                                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />

                                                        <span>{interest}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-primary to-accent-blue transition-all duration-500 group-hover:w-full" />
                                    </div>
                                </FadeIn>
                            )}
                        </div>
                    )}
                </>
            )}
        </section>
    );
}