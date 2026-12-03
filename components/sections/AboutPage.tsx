import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Qualities from "@/components/sections/Qualities";

export async function AboutContent() {
    return (
        <div className="pt-12">
            <About />

            <Education />

            <Experience />

            <Qualities />
        </div>
    );
}

export function AboutLoading() {
    return (
        <main className="min-h-screen space-y-16 px-5 pb-20 pt-32 sm:px-8">
            <div className="mx-auto max-w-7xl animate-pulse">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div className="space-y-5">
                        <div className="h-7 w-36 rounded-full bg-text-secondary/10" />
                        <div className="h-12 max-w-lg rounded-xl bg-text-secondary/10" />
                        <div className="h-5 max-w-xl rounded-lg bg-text-secondary/10" />
                        <div className="h-5 max-w-md rounded-lg bg-text-secondary/10" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div
                                key={index}
                                className="h-40 rounded-3xl border border-border bg-bg-card"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}