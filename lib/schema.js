import { siteConfig } from "./site";

export function getPersonSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": siteConfig.name,
        "url": siteConfig.url,
        "jobTitle": siteConfig.jobTitle,
        "email": siteConfig.email,
        "sameAs": [siteConfig.github, siteConfig.linkedin],
    };
}

export function getWebsiteSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": siteConfig.title,
        "url": siteConfig.url,
        "description": siteConfig.description,
        "author": {
            "@type": "Person",
            "name": siteConfig.name,
        },
    };
}

export function getProjectSchema(project) {
    return {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": project.title,
        "description": project.description,
        "url": `${siteConfig.url}/projects/${project.slug}`,
        "creator": {
            "@type": "Person",
            "name": siteConfig.name,
        },
        "keywords": project.technologies ? project.technologies.join(", ") : undefined,
        ...(project.url ? { "sameAs": project.url } : {}),
    };
}
