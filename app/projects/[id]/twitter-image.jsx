import { getProjectBySlug, projectsData } from "@/lib/projects";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Project preview";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
    return projectsData.map((project) => ({ id: project.slug }));
}

export default async function Image({ params }) {
    const { id } = await params;
    const project = getProjectBySlug(id);

    return renderOgImage({
        eyebrow: project ? project.role : "Project",
        title: project ? project.title : "Project",
        subtitle: project?.description,
    });
}
