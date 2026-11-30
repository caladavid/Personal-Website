import { siteConfig } from "@/lib/site";
import { projectsData } from "@/lib/projects";

// lastModified is omitted on purpose: a build-time date would change on every
// deploy and tell crawlers content changed when it did not.
export default function sitemap() {
    const projectRoutes = projectsData.map((project) => ({
        url: `${siteConfig.url}/projects/${project.slug}`,
    }));

    return [{ url: siteConfig.url }, ...projectRoutes];
}
