import { siteConfig } from "@/lib/site";

export default function robots() {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
            },
            { userAgent: "GPTBot", allow: "/" },
            { userAgent: "ChatGPT-User", allow: "/" },
            { userAgent: "OAI-SearchBot", allow: "/" },
            { userAgent: "ClaudeBot", allow: "/" },
            { userAgent: "Claude-Web", allow: "/" },
            { userAgent: "anthropic-ai", allow: "/" },
            { userAgent: "PerplexityBot", allow: "/" },
            { userAgent: "Perplexity-User", allow: "/" },
            { userAgent: "Google-Extended", allow: "/" },
            { userAgent: "GoogleOther", allow: "/" },
            { userAgent: "Gemini-Deep-Research", allow: "/" },
        ],
        sitemap: `${siteConfig.url}/sitemap.xml`,
    };
}
