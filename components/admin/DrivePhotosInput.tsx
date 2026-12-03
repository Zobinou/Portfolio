"use client";

import { useState } from "react";
import { ImageIcon, X, Link as LinkIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { driveThumbnail } from "@/lib/drive";

interface Props {
    value: string[];
    onChange: (urls: string[]) => void;
}

function normalizeDriveUrl(value: string): string | null {
    try {
        const url = new URL(value.trim());

        const hostname = url.hostname.toLowerCase();

        if (
            hostname !== "drive.google.com" &&
            hostname !== "docs.google.com"
        ) {
            return null;
        }

        let fileId: string | null = null;

        const pathMatch = url.pathname.match(/\/file\/d\/([^/]+)/);

        if (pathMatch?.[1]) {
            fileId = pathMatch[1];
        }

        if (!fileId) {
            fileId = url.searchParams.get("id");
        }

        if (!fileId || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
            return null;
        }

        return `https://drive.google.com/file/d/${fileId}/view`;
    } catch {
        return null;
    }
}

export default function DrivePhotosInput({
    value = [],
    onChange,
}: Props) {
    const [input, setInput] = useState("");
    const [rawDraft, setRawDraft] = useState(() => ({
        value,
        text: value.join("\n"),
    }));
    const raw =
        rawDraft.value.length === value.length &&
        rawDraft.value.every((url, index) => url === value[index])
            ? rawDraft.text
            : value.join("\n");
    const [showBulk, setShowBulk] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const addUrl = () => {
        const trimmed = input.trim();

        if (!trimmed) {
            setError("Veuillez saisir un lien Google Drive.");
            return;
        }

        const normalizedUrl = normalizeDriveUrl(trimmed);

        if (!normalizedUrl) {
            setError("Lien invalide. Utilisez un lien de partage Google Drive.");
            return;
        }

        const alreadyExists = value.some(
            (url) => normalizeDriveUrl(url) === normalizedUrl
        );

        if (alreadyExists) {
            setError("Cette image est déjà présente dans la galerie.");
            return;
        }

        const next = [...value, normalizedUrl];

        onChange(next);
        setRawDraft({ value: next, text: next.join("\n") });
        setInput("");
        setError(null);
    };

    const removeAt = (index: number) => {
        const next = value.filter((_, i) => i !== index);

        onChange(next);
        setRawDraft({ value: next, text: next.join("\n") });
        setError(null);
    };

    const handleBulkChange = (text: string) => {
        const urls = Array.from(
            new Set(
                text
                    .split(/\r?\n/)
                    .map((line) => normalizeDriveUrl(line))
                    .filter((url): url is string => Boolean(url))
            )
        );

        setRawDraft({ value: urls, text });
        onChange(urls);
        setError(null);
    };

    return (
        <div className="space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row">
                <input
                    type="text"
                    inputMode="url"
                    value={input}
                    onChange={(event) => {
                        setInput(event.target.value);
                        setError(null);
                    }}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            addUrl();
                        }
                    }}
                    placeholder="https://drive.google.com/file/d/..."
                    className="flex-1 rounded-lg border border-border bg-bg-card px-4 py-3 text-sm text-text-primary outline-none focus:border-primary"
                />

                <Button
                    type="button"
                    onClick={addUrl}
                    variant="outline"
                    disabled={!input.trim()}
                >
                    <LinkIcon className="mr-2 h-4 w-4" />
                    Ajouter
                </Button>
            </div>

            {error && (
                <p role="alert" className="text-xs text-red-500">
                    {error}
                </p>
            )}

            <button
                type="button"
                onClick={() => setShowBulk((previous) => !previous)}
                className="text-xs text-text-secondary underline-offset-2 hover:text-primary hover:underline"
            >
                {showBulk
                    ? "Masquer le collage en masse"
                    : "Coller plusieurs liens (un par ligne)"}
            </button>

            {showBulk && (
                <textarea
                    value={raw}
                    onChange={(event) => handleBulkChange(event.target.value)}
                    rows={4}
                    placeholder={
                        "https://drive.google.com/file/d/AAA/view\nhttps://drive.google.com/file/d/BBB/view"
                    }
                    className="w-full rounded-lg border border-border bg-bg-card px-4 py-2 text-xs text-text-primary outline-none focus:border-primary"
                />
            )}

            {value.length > 0 ? (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {value.map((url, index) => {
                        const thumbnail = driveThumbnail(url, 400);

                        return (
                            <div
                                key={`${url}-${index}`}
                                className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-bg-secondary"
                            >
                                {thumbnail ? (
                                    <Image
                                        src={thumbnail}
                                        alt={`Photo ${index + 1}`}
                                        fill
                                        sizes="(max-width: 640px) 33vw, 150px"
                                        className="object-cover"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-text-muted">
                                        <ImageIcon className="h-6 w-6" />
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={() => removeAt(index)}
                                    className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
                                    aria-label={`Supprimer la photo ${index + 1}`}
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <p className="text-xs text-text-muted">
                    Aucune photo Drive. Ajoutez un lien partagé Google Drive.
                </p>
            )}

            <p className="text-xs text-text-muted">
                {value.length} image(s) ajoutée(s).
            </p>
        </div>
    );
}