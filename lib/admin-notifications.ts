
export type AdminNotificationType =
    | "success"
    | "error"
    | "warning"
    | "info";

export type AdminNotificationOptions = {
    type?: AdminNotificationType;
    description?: string;
    duration?: number;
};

export type AdminNotificationDetail = {
    title: string;
    type: AdminNotificationType;
    description?: string;
    duration: number;
};

const DEFAULT_DURATION = 4500;

/**
 * Déclenche une notification globale dans le dashboard admin.
 *
 * Exemple :
 * notifyAdmin("Projet créé avec succès", {
 *     type: "success",
 *     description: "Votre projet a été enregistré.",
 * });
 */
export function notifyAdmin(
    title: string,
    options: AdminNotificationOptions = {}
): void {
    if (typeof window === "undefined") return;

    const detail: AdminNotificationDetail = {
        title,
        type: options.type ?? "success",
        description: options.description,
        duration: Math.max(1500, options.duration ?? DEFAULT_DURATION),
    };

    window.dispatchEvent(
        new CustomEvent<AdminNotificationDetail>(
            "admin:notification",
            { detail }
        )
    );
}
