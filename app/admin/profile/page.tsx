import { redirect } from "next/navigation";
import {
    UserRound,
    Mail,
    ShieldCheck,
    CalendarDays,
    Clock,
    Activity,
    CheckCircle2,
    ExternalLink,
    Fingerprint,
} from "lucide-react";
import Image from "next/image";
import { getAdminProfile } from "@/lib/admin-profile";
import { FaGithub } from "react-icons/fa";

export const instant = false;

function formatDate(date: Date | string | null | undefined) {
    if (!date) return "Non disponible";

    return new Intl.DateTimeFormat("fr-FR", {
        dateStyle: "long",
        timeStyle: "short",
    }).format(new Date(date));
}

export default async function AdminProfilePage() {
    const user = await getAdminProfile();

    if (!user) {
        redirect("/login");
    }

    const initials = user.name
        ?.split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase() || "AD";

    return (
        <div className="mx-auto max-w-6xl space-y-8 pb-12">
            <div>
                <p className="mb-2 text-sm font-medium text-primary">
                    ADMINISTRATION / COMPTE
                </p>

                <h1 className="text-3xl font-bold text-text-primary">
                    Mon profil
                </h1>

                <p className="mt-2 text-sm text-text-muted">
                    Consultez vos informations personnelles et votre
                    état de connexion.
                </p>
            </div>

            <section className="overflow-hidden rounded-3xl border border-border bg-bg-card">
                <div className="h-32 bg-linear-to-r from-primary/20 via-primary/10 to-transparent" />
                <div className="px-6 pb-7 sm:px-8">
                    <div className="-mt-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div className="flex items-end gap-4">
                            {user.image ? (
                                <Image
                                    src={user.image}
                                    alt={user.name || "Administrateur"}
                                    width={96}
                                    height={96}
                                    referrerPolicy="no-referrer"
                                    className="h-24 w-24 rounded-2xl border-4 border-bg-card bg-bg-primary object-cover shadow-xl"
                                />
                            ) : (
                                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-bg-card bg-primary/10 text-2xl font-bold text-primary shadow-xl">
                                    {initials}
                                </div>
                            )}
                            <div className="min-w-0 pb-1">
                                <h2 className="text-xl font-bold text-text-primary">
                                    {user.name || "Administrateur"}
                                </h2>
                                <p className="mt-1 break-all text-sm text-text-muted">
                                    {user.email}
                                </p>
                            </div>
                        </div>

                        <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                            </span>
                            <span className="text-xs font-semibold text-emerald-500">
                                Actif · En ligne
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
                <section className="rounded-2xl border border-border bg-bg-card p-6">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <UserRound size={21} />
                        </div>

                        <div>
                            <h3 className="font-bold text-text-primary">
                                Informations personnelles
                            </h3>
                            <p className="text-xs text-text-muted">
                                Informations de votre compte
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <InfoItem
                            icon={<UserRound size={17} />}
                            label="Nom complet"
                            value={user.name || "Non renseigné"}
                        />

                        <InfoItem
                            icon={<Mail size={17} />}
                            label="Adresse email"
                            value={user.email}
                        />

                        <InfoItem
                            icon={<ShieldCheck size={17} />}
                            label="Vérification email"
                            value={
                                user.emailVerified
                                    ? "Adresse vérifiée"
                                    : "Non vérifiée"
                            }
                            verified={user.emailVerified}
                        />

                        <InfoItem
                            icon={<Fingerprint size={17} />}
                            label="Identifiant utilisateur"
                            value={user.id}
                        />
                    </div>
                </section>

                <section className="rounded-2xl border border-border bg-bg-card p-6">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <ShieldCheck size={21} />
                        </div>

                        <div>
                            <h3 className="font-bold text-text-primary">
                                Authentification
                            </h3>
                            <p className="text-xs text-text-muted">
                                Informations de connexion
                            </p>
                        </div>
                    </div>

                    {user.githubConnected ? (
                        <div className="rounded-2xl border border-border bg-bg-primary p-4">

                            <div className="flex items-center justify-between gap-3">

                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-bg-card text-text-primary">
                                        <FaGithub size={27} />
                                    </div>

                                    <div>
                                        <p className="font-semibold text-text-primary">
                                            GitHub
                                        </p>
                                        <p className="text-xs text-text-muted">
                                            Fournisseur de connexion
                                        </p>
                                    </div>
                                </div>

                                <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-500">
                                    <CheckCircle2 size={14} />
                                    Connecté
                                </span>
                            </div>

                            <div className="mt-5 border-t border-border pt-4">
                                <p className="text-sm font-medium text-text-primary">
                                    Vous êtes connecté avec GitHub.
                                </p>

                                <p className="mt-1 text-xs leading-relaxed text-text-muted">
                                    Votre session administrateur est
                                    authentifiée par votre compte GitHub
                                    via Better Auth.
                                </p>

                                <a
                                    href="https://github.com/settings/profile"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
                                >
                                    Gérer mon compte GitHub
                                    <ExternalLink size={13} />
                                </a>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                            <p className="text-sm font-medium text-text-primary">
                                Aucun compte GitHub associé.
                            </p>
                        </div>
                    )}

                    <div className="mt-5 space-y-4">
                        <InfoItem
                            icon={<Activity size={17} />}
                            label="État de la session"
                            value="Session active"
                            verified
                        />

                        <InfoItem
                            icon={<Clock size={17} />}
                            label="Expiration de session"
                            value={formatDate(user.sessionExpiresAt)}
                        />

                    </div>
                </section>
            </div>

            <section className="rounded-2xl border border-border bg-bg-card p-6">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <CalendarDays size={21} />
                    </div>

                    <div>
                        <h3 className="font-bold text-text-primary">
                            Activité du compte
                        </h3>
                        <p className="text-xs text-text-muted">
                            Historique de votre compte administrateur
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <InfoItem
                        icon={<CalendarDays size={17} />}
                        label="Date de création"
                        value={formatDate(user.accountCreatedAt)}
                    />

                    <InfoItem
                        icon={<Clock size={17} />}
                        label="Dernière mise à jour"
                        value={formatDate(user.accountUpdatedAt)}
                    />
                </div>
            </section>
        </div>
    );
}

function InfoItem({
    icon,
    label,
    value,
    verified,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    verified?: boolean;
}) {
    return (
        <div className="flex min-w-0 items-start gap-3">
            <div className="mt-0.5 shrink-0 text-text-muted">
                {icon}
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-xs text-text-muted">
                    {label}
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-2">
                    <p className="break-all text-sm font-medium text-text-primary">
                        {value}
                    </p>

                    {verified !== undefined && (
                        <span className={verified
                            ? "text-emerald-500"
                            : "text-amber-500"
                        }>
                            {verified
                                ? <CheckCircle2 size={14} />
                                : null
                            }
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}