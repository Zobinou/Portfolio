import Contact from "@/components/sections/Contact";

export function ContactLoading() {
    return (
        <div className="mx-auto max-w-7xl animate-pulse px-5 py-20 sm:px-8 md:py-28">
            <div className="mx-auto h-10 max-w-md rounded-xl bg-text-secondary/10" />
            <div className="mx-auto mt-5 h-5 max-w-xl rounded-lg bg-text-secondary/10" />

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
                <div className="space-y-5">
                    <div className="h-48 rounded-3xl border border-border bg-bg-card" />
                    <div className="h-36 rounded-3xl border border-border bg-bg-card" />
                </div>

                <div className="h-137.5 rounded-3xl border border-border bg-bg-card" />
            </div>
        </div>
    );
}

export async function ContactContent() {
    return <Contact />;
}