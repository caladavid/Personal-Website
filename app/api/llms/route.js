import { siteConfig } from "@/lib/site";
import { projectsData } from "../../projects/[id]/page";

export const dynamic = "force-dynamic";

export async function GET() {
    const projectLines = projectsData
        .map((project) => `- [${project.title}](${siteConfig.url}/projects/${project.slug}): ${project.description}`)
        .join("\n");

    const content = `# ${siteConfig.name}

> ${siteConfig.description}

## About
${siteConfig.name} is a ${siteConfig.jobTitle} based remotely, reachable at ${siteConfig.email} and on GitHub at ${siteConfig.github}.

## Projects
${projectLines}
`;

    return new Response(content, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
        },
    });
}
