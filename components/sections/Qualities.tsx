
"use client";

import { useEffect, useState } from "react";

import {
  Sparkles,
  CheckCircle2,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

import {
  StaggerGroup,
  StaggerItem,
} from "@/components/animations/StaggerGroup";

import FadeIn from "@/components/animations/FadeIn";

interface QualityItem {
  id?: string;
  name?: string;
  title?: string;
  label?: string;
  quality?: string;
  text?: string;
  order?: number;
}

function getQualityText(item: unknown): string | null {
  if (typeof item === "string") {
    return item.trim() || null;
  }

  if (typeof item !== "object" || item === null) {
    return null;
  }

  const quality = item as QualityItem;

  const value =
    quality.name ??
    quality.title ??
    quality.label ??
    quality.quality ??
    quality.text;

  return typeof value === "string" ? value.trim() || null : null;
}

function QualitiesLoading() {
  return (
    <div className="mt-14 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
      {Array.from({ length: 8 }, (_, index) => (
        <div
          key={`quality-skeleton-${index}`}
          className="min-h-36.25 animate-pulse rounded-3xl border border-border/70 bg-bg-card/90 p-5 sm:p-6"
        >
          <div className="flex items-center justify-between">
            <div className="h-11 w-11 rounded-2xl bg-text-secondary/10" />
            <div className="h-4 w-8 rounded-lg bg-text-secondary/10" />
          </div>

          <div className="mt-7 h-5 w-3/4 rounded-lg bg-text-secondary/10" />
        </div>
      ))}
    </div>
  );
}

export default function Qualities() {
  const [qualities, setQualities] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchQualities() {
      try {
        const response = await fetch("/api/qualities", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Erreur API Qualities : ${response.status} ${response.statusText}`
          );
        }

        const result: unknown = await response.json();

        if (!Array.isArray(result)) {
          throw new Error(
            "La réponse de l'API des qualités est invalide."
          );
        }

        const normalizedQualities = result
          .map(getQualityText)
          .filter((quality): quality is string => quality !== null);

        setQualities(normalizedQualities);
        setHasError(false);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error(
          "[Qualities] Erreur de récupération des qualités :",
          error
        );

        setQualities([]);
        setHasError(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void fetchQualities();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <section
      id="qualities"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-border/40 bg-bg-secondary/20 py-20 md:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-96 w-96 rounded-full bg-accent-blue/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn direction="up">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <HeartHandshake className="h-4 w-4 text-primary" />

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs">
                My Qualities
              </span>
            </div>

            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
              Ce que j&apos;apporte{" "}
              <span className="bg-linear-to-r from-primary to-accent-blue bg-clip-text text-transparent">
                à chaque projet
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base sm:leading-9">
              Au-delà des compétences techniques, mes qualités humaines
              contribuent à ma manière de travailler, de collaborer et
              d&apos;aborder chaque nouveau défi.
            </p>

            {!isLoading && !hasError && (
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-border/70 bg-bg-card/80 px-4 py-2 shadow-sm">
                <HeartHandshake className="h-4 w-4 text-primary" />

                <span className="text-xs font-semibold text-text-secondary">
                  {qualities.length} qualités présentées
                </span>

                <Sparkles className="h-3.5 w-3.5 text-primary" />
              </div>
            )}
          </div>
        </FadeIn>

        {isLoading ? (
          <QualitiesLoading />
        ) : hasError ? (
          <div className="mt-14 rounded-3xl border border-red-500/20 bg-bg-card p-10 text-center">
            <HeartHandshake className="mx-auto h-10 w-10 text-red-500/70" />

            <h3 className="mt-4 font-display text-lg font-bold text-text-primary">
              Impossible de charger les qualités
            </h3>

            <p className="mt-2 text-sm text-text-secondary">
              Une erreur est survenue lors de la récupération des données.
              Veuillez réessayer ultérieurement.
            </p>
          </div>
        ) : qualities.length > 0 ? (
          <StaggerGroup className="mt-14 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
            {qualities.map((quality, index) => (
              <StaggerItem key={`${quality}-${index}`}>
                <article className="group relative flex h-full min-h-36.25 flex-col justify-between overflow-hidden rounded-3xl border border-border/70 bg-bg-card/90 p-5 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 blur-3xl transition-colors duration-500 group-hover:bg-primary/15"
                  />

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>

                    <span className="font-display text-sm font-bold tracking-widest text-text-secondary/30 transition-colors duration-300 group-hover:text-primary/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative mt-7 flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold leading-relaxed text-text-primary transition-colors duration-300 group-hover:text-primary sm:text-base">
                      {quality}
                    </h3>

                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-text-secondary/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-primary to-accent-blue transition-all duration-500 group-hover:w-full" />
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        ) : (
          <div className="mt-14 rounded-3xl border border-border bg-bg-card p-10 text-center">
            <Sparkles className="mx-auto h-10 w-10 text-primary/50" />

            <p className="mt-4 text-sm text-text-secondary">
              Les qualités humaines seront bientôt disponibles.
            </p>
          </div>
        )}

        <FadeIn direction="up">
          <div className="mx-auto mt-14 flex max-w-xl items-center justify-center gap-3 rounded-2xl border border-primary/15 bg-primary/5 px-5 py-4 text-center">
            <Sparkles className="h-5 w-5 shrink-0 text-primary" />

            <p className="text-xs font-medium leading-relaxed text-text-secondary sm:text-sm">
              Des compétences qui évoluent, une motivation qui grandit.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}