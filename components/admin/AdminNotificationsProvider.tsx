"use client";

import {
    useCallback,
    useEffect,
    useState,
} from "react";

import {
    AlertCircle,
    AlertTriangle,
    CheckCircle2,
    Info,
    X,
    type LucideIcon,
} from "lucide-react";

import type {
    AdminNotificationDetail,
    AdminNotificationType,
} from "@/lib/admin-notifications";

type AdminNotification = AdminNotificationDetail & {
    id: string;
};

const notificationStyles: Record<
    AdminNotificationType,
    {
        icon: LucideIcon;
        container: string;
        iconColor: string;
        progress: string;
    }
> = {
    success: {
        icon: CheckCircle2,
        container:
            "border-emerald-200 bg-white dark:border-emerald-900 dark:bg-gray-950",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        progress: "bg-emerald-500",
    },
    error: {
        icon: AlertCircle,
        container:
            "border-red-200 bg-white dark:border-red-900 dark:bg-gray-950",
        iconColor: "text-red-600 dark:text-red-400",
        progress: "bg-red-500",
    },
    warning: {
        icon: AlertTriangle,
        container:
            "border-amber-200 bg-white dark:border-amber-900 dark:bg-gray-950",
        iconColor: "text-amber-600 dark:text-amber-400",
        progress: "bg-amber-500",
    },
    info: {
        icon: Info,
        container:
            "border-blue-200 bg-white dark:border-blue-900 dark:bg-gray-950",
        iconColor: "text-blue-600 dark:text-blue-400",
        progress: "bg-blue-500",
    },
};

function NotificationItem({
    notification,
    onDismiss,
}: {
    notification: AdminNotification;
    onDismiss: (id: string) => void;
}) {
    const style = notificationStyles[notification.type];
    const Icon = style.icon;

    useEffect(() => {
        const timeout = window.setTimeout(() => {
            onDismiss(notification.id);
        }, notification.duration);

        return () => window.clearTimeout(timeout);
    }, [notification.id, notification.duration, onDismiss]);

    return (
        <div
            role={notification.type === "error" ? "alert" : "status"}
            className={`pointer-events-auto relative overflow-hidden rounded-2xl border p-4 shadow-lg shadow-black/5 transition-all duration-200 ${style.container}`}
        >
            <div className="flex items-start gap-3">
                <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-900 ${style.iconColor}`}
                >
                    <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                    <p className="wrap-break-word text-sm font-bold text-gray-900 dark:text-gray-100">
                        {notification.title}
                    </p>

                    {notification.description && (
                        <p className="mt-1 wrap-break-word text-xs leading-5 text-gray-500 dark:text-gray-400">
                            {notification.description}
                        </p>
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => onDismiss(notification.id)}
                    aria-label="Fermer la notification"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:hover:bg-gray-800 dark:hover:text-gray-200"
                >
                    <X size={17} />
                </button>
            </div>

            <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gray-100 dark:bg-gray-800">
                <div
                    className={`h-full origin-left ${style.progress}`}
                    style={{
                        animation: `admin-notification-progress ${notification.duration}ms linear forwards`,
                    }}
                />
            </div>
        </div>
    );
}

export function AdminNotificationProvider() {
    const [notifications, setNotifications] = useState<
        AdminNotification[]
    >([]);

    const dismissNotification = useCallback((id: string) => {
        setNotifications((current) =>
            current.filter((notification) => notification.id !== id)
        );
    }, []);

    useEffect(() => {
        const handleNotification = (event: Event) => {
            const customEvent =
                event as CustomEvent<AdminNotificationDetail>;

            const detail = customEvent.detail;

            if (!detail || typeof detail.title !== "string") {
                return;
            }

            const notification: AdminNotification = {
                ...detail,
                id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            };

            setNotifications((current) => [
                ...current,
                notification,
            ].slice(-4));
        };

        window.addEventListener(
            "admin:notification",
            handleNotification
        );

        return () => {
            window.removeEventListener(
                "admin:notification",
                handleNotification
            );
        };
    }, []);

    return (
        <>
            <style jsx global>{`
                @keyframes admin-notification-progress {
                    from {
                        transform: scaleX(1);
                    }
                    to {
                        transform: scaleX(0);
                    }
                }
            `}</style>

            <div
                aria-label="Notifications du dashboard"
                className="pointer-events-none fixed right-4 top-4 z-100 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 sm:right-6 sm:top-6"
            >
                {notifications.map((notification) => (
                    <NotificationItem
                        key={notification.id}
                        notification={notification}
                        onDismiss={dismissNotification}
                    />
                ))}
            </div>
        </>
    );
}
