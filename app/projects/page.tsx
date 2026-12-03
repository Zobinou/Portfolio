import type { Metadata } from "next";

import Projects from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projets | Zo Lantosoa",
  description:
    "Découvrez les projets de Zo Lantosoa, ses réalisations et les technologies utilisées.",
};

export default function ProjectsPage() {
  return <Projects />;
}