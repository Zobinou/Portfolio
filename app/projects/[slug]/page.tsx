import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, ExternalLink, Calendar, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { FaGithub } from "react-icons/fa";

export const instant = false;
interface PageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
    const { id } = await params;
    const project = await prisma.project.findUnique({ where: { id, published: true } });

    if (!project) return { title: "Projet introuvable" };

    return {
        title: `${project.titre} | Portfolio`,
        description: project.description.substring(0, 160),
    };
}

export default async function ProjectDetailPage({ params }: PageProps) {
    const { id } = await params;
    const project = await prisma.project.findUnique({ where: { id } });

    if (!project || !project.published) notFound();

    return (
        <main className="min-h-screen bg-bg-primary pt-32 pb-24">
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
                <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-primary">
                    <ArrowLeft className="h-4 w-4" /> Retour aux projets
                </Link>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Badge variant="secondary">
                        {project.typeProjet}
                    </Badge>
                    <span className="flex items-center gap-1 text-sm text-text-muted">
                        <Calendar size={14} />
                        {format(new Date(project.createdAt), "dd MMMM yyyy", { locale: fr })}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-text-muted ml-auto">
                        <Heart size={14} className="text-red-500 fill-red-500" /> {project.likes} likes
                    </span>
                </div>

                <h1 className="font-display mt-4 text-3xl font-bold text-text-primary md:text-5xl">
                    {project.titre}
                </h1>

                <div className="mt-8 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline">{tech}</Badge>
                    ))}
                </div>

                <div className="mt-10 overflow-hidden rounded-2xl border border-border">
                    <Image
                        src={project.drivePhotos[0]}
                        alt={project.titre}
                        width={1200}
                        height={800}
                        unoptimized
                        className="w-full object-cover"
                    />
                </div>

                <div className="mt-10 prose prose-invert max-w-none">
                    <p className="text-base leading-relaxed text-text-secondary whitespace-pre-wrap">
                        {project.description}
                    </p>
                </div>

                {project.drivePhotos.length > 1 && (
                    <div className="mt-12 grid grid-cols-2 gap-4">
                        {project.drivePhotos.slice(1).map((photo, index) => (
                            <div key={index} className="overflow-hidden rounded-xl border border-border">
                                <Image src={photo} alt={`Galerie ${index + 2}`} width={600} height={400} unoptimized className="w-full object-cover" />
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8">
                    {project.lienCodeSource && (
                        <Button render={<a href={project.lienCodeSource} target="_blank" rel="noreferrer" />} nativeButton={false}>
                            <FaGithub className="mr-2 h-4 w-4" /> Code source
                        </Button>
                    )}
                    {project.lien && (
                        <Button variant="outline" render={<a href={project.lien} target="_blank" rel="noreferrer" />} nativeButton={false}>
                            <ExternalLink className="mr-2 h-4 w-4" /> Démo en ligne
                        </Button>
                    )}
                    <Button variant="ghost" render={<Link href="/projects" />} nativeButton={false} className="ml-auto">
                        Tous les projets
                    </Button>
                </div>
            </div>
        </main>
    );
}