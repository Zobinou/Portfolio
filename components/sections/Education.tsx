
"use client";

import { useEffect, useState } from "react";

import {
  GraduationCap,
  CalendarDays,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";

export interface EducationItem {
  id?: string;
  periode: string;
  titre: string;
  organisation: string;
  lieu: string;
  current?: boolean;
  order?: number;
}

function EducationLoading() {
  return (
    <div className="mx-auto mt-14 max-w-4xl space-y-6 sm:mt-16 sm:space-y-8">
      {Array.from({ length: 3 }, (_, index) => (
        <div
          key={`education-skeleton-${index}`}
          className="relative pl-12 sm:pl-16"
        >
          <div className="absolute left-0 top-6 h-9 w-9 animate-pulse rounded-full bg-text-secondary/10 sm:h-10 sm:w-10" />

          <div className="min-h-52 animate-pulse rounded-3xl border border-border/70 bg-bg-card/90 p-5 sm:p-7">
            <div className="h-7 w-32 rounded-full bg-text-secondary/10" />
            <div className="mt-6 h-6 w-3/4 rounded-lg bg-text-secondary/10" />
            <div className="mt-4 h-4 w-1/2 rounded-lg bg-text-secondary/10" />
            <div className="mt-8 h-px w-full bg-text-secondary/10" />
            <div className="mt-5 h-4 w-1/3 rounded-lg bg-text-secondary/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Education() {
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Récupération des formations depuis l'API Prisma
  useEffect(() => {
    const controller = new AbortController();

    async function fetchEducation() {
      try {
        const response = await fetch("/api/education", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Erreur API Education : ${response.status} ${response.statusText}`
          );
        }

        const result: unknown = await response.json();

        if (!Array.isArray(result)) {
          throw new Error(
            "La réponse de l'API des formations est invalide."
          );
        }

        setEducation(result as EducationItem[]);
        setHasError(false);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error(
          "[Education] Erreur de récupération des formations :",
          error
        );

        setEducation([]);
        setHasError(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void fetchEducation();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <section
      id="education"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-border/40 bg-bg-secondary/20 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <GraduationCap className="h-4 w-4 text-primary" />

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs">
                Education
              </span>
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
              Ma formation{" "}
              <span className="bg-linear-to-r from-primary to-accent-blue bg-clip-text text-transparent">
                académique
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
              Les différentes étapes de mon parcours académique,
              à travers lesquelles je développe mes connaissances
              et mes compétences.
            </p>
          </div>
        </FadeIn>

        {isLoading ? (
          <EducationLoading />
        ) : hasError ? (
          <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-red-500/20 bg-bg-card p-10 text-center">
            <GraduationCap className="mx-auto h-10 w-10 text-red-500/70" />

            <h3 className="mt-4 font-display text-lg font-bold text-text-primary">
              Impossible de charger les formations
            </h3>

            <p className="mt-2 text-sm leading-7 text-text-secondary">
              Une erreur est survenue lors de la récupération des données.
              Veuillez réessayer ultérieurement.
            </p>
          </div>
        ) : education.length > 0 ? (
          <div className="mx-auto mt-14 max-w-4xl sm:mt-16">
            <div className="relative space-y-6 sm:space-y-8">
              <span
                aria-hidden="true"
                className="absolute bottom-8 left-4.25 top-8 w-px bg-linear-to-b from-primary via-accent-blue to-transparent sm:left-4.75"
              />

              {education.map((edu, index) => (
                <FadeIn
                  key={edu.id ?? `${edu.periode}-${edu.titre}-${index}`}
                  delay={index * 0.1}
                  direction="left"
                >
                  <div className="group relative pl-12 sm:pl-16">
                    <div className="absolute left-0 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border-4 border-bg-secondary bg-primary text-white shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10">
                      <GraduationCap className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                    </div>

                    <article className="relative overflow-hidden rounded-3xl border border-border/70 bg-bg-card/90 p-5 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-7">
                      <div
                        aria-hidden="true"
                        className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-colors duration-500 group-hover:bg-primary/10"
                      />

                      <div className="relative">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary sm:text-xs">
                            <CalendarDays className="h-3.5 w-3.5" />
                            {edu.periode}
                          </span>

                          {edu.current && (
                            <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-green-600 dark:text-green-400">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
                              En cours
                            </span>
                          )}
                        </div>

                        <div className="mt-5 flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-display text-lg font-bold leading-snug text-text-primary transition-colors duration-300 group-hover:text-primary sm:text-xl">
                              {edu.titre}
                            </h3>

                            <p className="mt-2 text-sm font-semibold leading-relaxed text-text-secondary sm:text-base">
                              {edu.organisation}
                            </p>
                          </div>

                          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-text-secondary/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                        </div>

                        <div className="mt-5 flex items-center gap-2 border-t border-border/60 pt-4 text-xs text-text-secondary sm:text-sm">
                          <MapPin className="h-4 w-4 shrink-0 text-primary" />
                          <span>{edu.lieu}</span>
                        </div>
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
            <GraduationCap className="mx-auto h-10 w-10 text-primary/50" />

            <h3 className="mt-4 font-display text-lg font-bold text-text-primary">
              Aucune formation disponible
            </h3>

            <p className="mt-2 text-sm leading-7 text-text-secondary">
              Les formations académiques seront affichées ici
              dès qu&apos;elles seront disponibles.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}