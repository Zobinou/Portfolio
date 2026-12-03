
"use client";

import { useEffect, useState } from "react";

import {
  Briefcase,
  CalendarDays,
  Building2,
  ArrowUpRight,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";

export interface ExperienceItem {
  id?: string;
  periode: string;
  titre: string;
  organisation?: string | null;
  description: string;
  current?: boolean;
  order?: number;
}

function ExperienceLoading() {
  return (
    <div className="mx-auto mt-14 max-w-4xl space-y-6 sm:mt-16 sm:space-y-8">
      {Array.from({ length: 3 }, (_, index) => (
        <div
          key={`experience-skeleton-${index}`}
          className="relative pl-12 sm:pl-16"
        >
          <div className="absolute left-0 top-6 h-9 w-9 animate-pulse rounded-full bg-text-secondary/10 sm:h-10 sm:w-10" />

          <div className="min-h-56 animate-pulse rounded-3xl border border-border/70 bg-bg-card/90 p-5 sm:p-7">
            <div className="h-7 w-32 rounded-full bg-text-secondary/10" />
            <div className="mt-6 h-6 w-3/4 rounded-lg bg-text-secondary/10" />
            <div className="mt-5 h-4 w-1/2 rounded-lg bg-text-secondary/10" />
            <div className="mt-7 space-y-3">
              <div className="h-3 w-full rounded-lg bg-text-secondary/10" />
              <div className="h-3 w-5/6 rounded-lg bg-text-secondary/10" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Experience() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Récupération des expériences depuis l'API Prisma
  useEffect(() => {
    const controller = new AbortController();

    async function fetchExperiences() {
      try {
        const response = await fetch("/api/experiences", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Erreur API Experiences : ${response.status} ${response.statusText}`
          );
        }

        const result: unknown = await response.json();

        if (!Array.isArray(result)) {
          throw new Error(
            "La réponse de l'API des expériences est invalide."
          );
        }

        setExperiences(result as ExperienceItem[]);
        setHasError(false);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error(
          "[Experience] Erreur de récupération des expériences :",
          error
        );

        setExperiences([]);
        setHasError(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void fetchExperiences();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <section
      id="experience"
      className="relative isolate scroll-mt-20 overflow-hidden py-20 md:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-accent-blue/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <Briefcase className="h-4 w-4 text-primary" />

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs">
                Experience
              </span>
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
              Mon parcours{" "}
              <span className="bg-linear-to-r from-primary to-accent-blue bg-clip-text text-transparent">
                professionnel
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
              Mes expériences professionnelles, les projets auxquels
              j&apos;ai contribué et les compétences développées au fil
              de mon parcours.
            </p>
          </div>
        </FadeIn>

        {isLoading ? (
          <ExperienceLoading />
        ) : hasError ? (
          <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-red-500/20 bg-bg-card p-10 text-center">
            <Briefcase className="mx-auto h-10 w-10 text-red-500/70" />

            <h3 className="mt-4 font-display text-lg font-bold text-text-primary">
              Impossible de charger les expériences
            </h3>

            <p className="mt-2 text-sm leading-7 text-text-secondary">
              Une erreur est survenue lors de la récupération des données.
              Veuillez réessayer ultérieurement.
            </p>
          </div>
        ) : experiences.length > 0 ? (
          <div className="mx-auto mt-14 max-w-4xl sm:mt-16">
            <div className="relative space-y-6 sm:space-y-8">
              <span
                aria-hidden="true"
                className="absolute bottom-8 left-4.25 top-8 w-px bg-linear-to-b from-primary via-accent-blue to-transparent sm:left-4.75"
              />

              {experiences.map((exp, index) => (
                <FadeIn
                  key={exp.id ?? `${exp.periode}-${exp.titre}-${index}`}
                  delay={index * 0.1}
                  direction="left"
                >
                  <div className="group relative pl-12 sm:pl-16">
                    <div className="absolute left-0 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border-4 border-bg-primary bg-accent-blue text-white shadow-lg shadow-accent-blue/20 transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10">
                      <Briefcase className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                    </div>

                    <article className="relative overflow-hidden rounded-3xl border border-border/70 bg-bg-card/90 p-5 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-7">
                      <div
                        aria-hidden="true"
                        className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent-blue/5 blur-3xl transition-colors duration-500 group-hover:bg-accent-blue/15"
                      />

                      <div className="relative">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary sm:text-xs">
                            <CalendarDays className="h-3.5 w-3.5" />
                            {exp.periode}
                          </span>

                          {exp.current && (
                            <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-green-600 dark:text-green-400">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
                              Présent
                            </span>
                          )}
                        </div>

                        <div className="mt-5 flex items-start justify-between gap-3">
                          <h3 className="font-display text-lg font-bold leading-snug text-text-primary transition-colors duration-300 group-hover:text-primary sm:text-xl">
                            {exp.titre}
                          </h3>

                          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-text-secondary/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                        </div>

                        {exp.organisation && (
                          <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-xl border border-border/60 bg-bg-secondary/60 px-3 py-2">
                            <Building2 className="h-4 w-4 shrink-0 text-primary" />

                            <span className="truncate text-sm font-semibold text-text-secondary">
                              {exp.organisation}
                            </span>
                          </div>
                        )}

                        <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
                          {exp.description}
                        </p>
                      </div>

                      <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-primary to-accent-blue transition-all duration-500 group-hover:w-full" />
                    </article>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-border bg-bg-card p-10 text-center">
            <Briefcase className="mx-auto h-10 w-10 text-primary/50" />

            <h3 className="mt-4 font-display text-lg font-bold text-text-primary">
              Aucune expérience disponible
            </h3>

            <p className="mt-2 text-sm leading-7 text-text-secondary">
              Les expériences professionnelles seront affichées ici
              dès qu&apos;elles seront disponibles.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}