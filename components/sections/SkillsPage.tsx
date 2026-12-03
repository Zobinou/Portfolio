import Skills from "@/components/sections/Skills";

export function SkillsLoading() {
    return (
        <div className="mx-auto max-w-7xl animate-pulse px-5 py-20 sm:px-8 md:py-28">
            <div className="mx-auto h-8 w-40 rounded-full bg-text-secondary/10" />
            <div className="mx-auto mt-5 h-12 max-w-md rounded-xl bg-text-secondary/10" />
            <div className="mx-auto mt-4 h-5 max-w-xl rounded-lg bg-text-secondary/10" />

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-52 rounded-3xl border border-border bg-bg-card"
                    />
                ))}
            </div>
        </div>
    );
}

export function SkillsContent() {
    return <Skills />;
}