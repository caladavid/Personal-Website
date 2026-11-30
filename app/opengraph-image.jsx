import { siteConfig } from "@/lib/site";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = siteConfig.title;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
    return renderOgImage({
        eyebrow: siteConfig.name,
        title: "Full Stack Developer",
        subtitle: "I build thoughtful web experiences that solve real problems.",
    });
}
