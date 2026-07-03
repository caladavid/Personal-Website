import { siteConfig } from "@/lib/site";
import { projectsData } from "./projects/[id]/page";

export default function sitemap() {
    const projectRoutes = projectsData.map((project) => ({
        url: `${siteConfig.url}/projects/${project.slug}`,
        lastModified: new Date(),
    }));

    return [
        {
            url: siteConfig.url,
            lastModified: new Date(),
        },
        ...projectRoutes,
    ];
}
