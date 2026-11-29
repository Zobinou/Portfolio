"use client";

import { useRouter } from "next/navigation";
import { useForm, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import {
    ArrowLeft,
    Save,
    X,
    Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import { schemas, type EntityKey } from "@/lib/admin/config";
import { notifyAdmin } from "@/lib/admin-notifications";

import IconPicker from "./IconPicker";

type FieldType = "text" | "number" | "textarea" | "checkbox" | "icon";

interface Field {
    name: string;
    label: string;
    type: FieldType;
    required?: boolean;
    placeholder?: string;
}

interface Props {
    entity: EntityKey;
    title: string;
    fields: Field[];
    defaults: Record<string, unknown>;
    initial?: Record<string, unknown>;
    id?: string;
}

const inputClass =
    "flex w-full rounded-xl border border-border bg-bg-card px-4 py-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50";

const labelClass =
    "mb-2 block text-sm font-semibold text-text-primary";

function getResponseMessage(
    payload: unknown,
    fallback: string
): string {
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

export default function EntityForm({
    entity,
    title,
    fields,
    defaults,
    initial,
    id,
}: Props) {
    const router = useRouter();
    const schema = schemas[entity];

    const {
        register,
        handleSubmit,
        control,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<FieldValues>({
        resolver: zodResolver(schema),
        defaultValues: { ...defaults, ...initial },
    });

    const onSubmit = async (data: FieldValues) => {
        const isEditing = Boolean(id);

        const url = isEditing
            ? `/api/admin/${entity}/${encodeURIComponent(id!)}`
            : `/api/admin/${entity}`;

        try {
            const response = await fetch(url, {
                method: isEditing ? "PATCH" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const payload: unknown = await response
                .json()
                .catch(() => null);

            if (response.status === 401) {
                const callbackUrl = isEditing
                    ? `/admin/${entity}/${id}`
                    : `/admin/${entity}/new`;

                router.replace(
                    `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
                );

                return;
            }

            if (!response.ok) {
                throw new Error(
                    getResponseMessage(
                        payload,
                        isEditing
                            ? `Impossible de modifier cet élément de ${title}.`
                            : `Impossible de créer cet élément de ${title}.`
                    )
                );
            }

            notifyAdmin(
                isEditing
                    ? "Modification réussie"
                    : "Création réussie",
                {
                    type: "success",
                    description: isEditing
                        ? `Les informations de ${title.toLowerCase()} ont été mises à jour.`
                        : `Le nouvel élément de ${title.toLowerCase()} a été créé.`,
                }
            );

            router.push(`/admin/${entity}`);
            router.refresh();
        } catch (error) {
            console.error(`[EntityForm] ${entity} save error:`, error);

            const message =
                error instanceof Error
                    ? error.message
                    : "Une erreur est survenue pendant l'enregistrement.";

            notifyAdmin("Échec de l'enregistrement", {
                type: "error",
                description: message,
                duration: 6000,
            });
        }
    };

    const onInvalid = () => {
        notifyAdmin("Formulaire incomplet ou invalide", {
            type: "warning",
            description:
                "Vérifiez les champs signalés dans le formulaire avant de continuer.",
            duration: 5000,
        });
    };

    const submitForm = handleSubmit(onSubmit, onInvalid);

    return (
        <div className="mx-auto flex w-full max-w-[1600px] flex-col px-4 py-6 md:px-8 lg:px-10">
            <div className="sticky top-0 z-10 -mx-4 mb-8 flex flex-col items-start justify-between gap-4 border-b border-border/40 bg-bg-primary/80 px-4 py-4 backdrop-blur-md sm:flex-row sm:items-center md:-mx-8 md:px-8 lg:-mx-10 lg:px-10">
                <div>
                    <Link
                        href={`/admin/${entity}`}
                        className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-primary"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Retour à la liste
                    </Link>

                    <h1 className="font-display text-2xl font-bold text-text-primary md:text-3xl">
                        {title}
                    </h1>

                    <p className="mt-1 text-sm text-text-secondary">
                        {id
                            ? "Modifiez les informations de cet élément."
                            : "Ajoutez un nouvel élément à votre portfolio."}
                    </p>
                </div>

                <div className="flex w-full items-center gap-3 sm:w-auto">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.back()}
                        disabled={isSubmitting}
                        className="w-full rounded-xl sm:w-auto"
                    >
                        <X className="mr-2 h-4 w-4" />
                        Annuler
                    </Button>

                    <Button
                        type="button"
                        onClick={() => void submitForm()}
                        disabled={isSubmitting}
                        className="w-full rounded-xl sm:w-auto"
                    >
                        {isSubmitting ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Save className="mr-2 h-4 w-4" />
                        )}

                        {isSubmitting
                            ? "Enregistrement..."
                            : id
                                ? "Sauvegarder"
                                : "Créer"}
                    </Button>
                </div>
            </div>

            <Card className="border-border/60 shadow-sm">
                <CardHeader className="border-b border-border/40 pb-6">
                    <CardTitle>Détails de l&apos;élément</CardTitle>
                    <CardDescription>
                        Remplissez les informations ci-dessous pour configurer cet élément.
                    </CardDescription>
                </CardHeader>

                <CardContent className="pt-6">
                    <form
                        id="entity-form"
                        onSubmit={submitForm}
                        noValidate
                        className="grid grid-cols-1 gap-x-6 gap-y-7 md:grid-cols-2 lg:grid-cols-3"
                    >
                        {fields.map((field) => {
                            const isFullWidth =
                                field.type === "textarea" ||
                                field.type === "icon";

                            const fieldError = errors[field.name];

                            return (
                                <div
                                    key={field.name}
                                    className={
                                        isFullWidth
                                            ? "md:col-span-2 lg:col-span-3"
                                            : ""
                                    }
                                >
                                    <label
                                        htmlFor={field.name}
                                        className={labelClass}
                                    >
                                        {field.label}

                                        {field.required && (
                                            <span className="ml-1 text-red-500">
                                                *
                                            </span>
                                        )}
                                    </label>

                                    {field.type === "textarea" ? (
                                        <textarea
                                            id={field.name}
                                            {...register(field.name)}
                                            rows={5}
                                            placeholder={field.placeholder}
                                            aria-invalid={Boolean(fieldError)}
                                            className={`${inputClass} resize-y`}
                                        />
                                    ) : field.type === "checkbox" ? (
                                        <div className="flex min-h-11 items-center gap-3 rounded-xl border border-border bg-bg-card px-4">
                                            <input
                                                id={field.name}
                                                type="checkbox"
                                                {...register(field.name)}
                                                className="h-5 w-5 rounded border-border text-primary focus:ring-primary"
                                            />

                                            <label
                                                htmlFor={field.name}
                                                className="cursor-pointer text-sm text-text-secondary"
                                            >
                                                Activer cette option
                                            </label>
                                        </div>
                                    ) : field.type === "icon" ? (
                                        <div
                                            className={`rounded-xl border bg-bg-card p-5 ${fieldError
                                                ? "border-red-500"
                                                : "border-border"
                                                }`}
                                        >
                                            <IconPicker
                                                control={control}
                                                name={field.name}
                                                onChange={(iconName) =>
                                                    setValue(
                                                        field.name,
                                                        iconName,
                                                        {
                                                            shouldDirty: true,
                                                            shouldValidate: true,
                                                        }
                                                    )
                                                }
                                            />
                                        </div>
                                    ) : (
                                        <input
                                            id={field.name}
                                            type={field.type}
                                            step={
                                                field.type === "number"
                                                    ? "any"
                                                    : undefined
                                            }
                                            {...register(field.name)}
                                            placeholder={field.placeholder}
                                            aria-invalid={Boolean(fieldError)}
                                            className={`${inputClass} ${fieldError
                                                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                                                : ""
                                                }`}
                                        />
                                    )}

                                    {fieldError && (
                                        <p
                                            role="alert"
                                            className="mt-1.5 text-xs font-medium text-red-500"
                                        >
                                            {String(
                                                fieldError.message ??
                                                "Champ invalide"
                                            )}
                                        </p>
                                    )}
                                </div>
                            );
                        })}

                        <div className="flex flex-col gap-3 border-t border-border/40 pt-5 md:col-span-2 lg:col-span-3 sm:flex-row sm:justify-end">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.back()}
                                disabled={isSubmitting}
                                className="rounded-xl"
                            >
                                <X className="mr-2 h-4 w-4" />
                                Annuler
                            </Button>

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-xl"
                            >
                                {isSubmitting ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Save className="mr-2 h-4 w-4" />
                                )}

                                {isSubmitting
                                    ? "Enregistrement..."
                                    : id
                                        ? "Sauvegarder les modifications"
                                        : "Créer l'élément"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}