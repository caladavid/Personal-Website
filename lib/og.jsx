import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

// Shared Open Graph card, matching the site palette (tailwind.config.js).
export function renderOgImage({ eyebrow, title, subtitle }) {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "72px 80px",
                    background: "#151819",
                    color: "#F6F6F6",
                    fontFamily: "sans-serif",
                }}
            >
                <div style={{ display: "flex", fontSize: 28, color: "#ea5924", textTransform: "uppercase", letterSpacing: 2 }}>
                    {eyebrow}
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", fontSize: 96, fontWeight: 700, textTransform: "uppercase", lineHeight: 1 }}>
                        {title}
                    </div>
                    {subtitle && (
                        <div style={{ display: "flex", fontSize: 32, color: "#e9e9ea", marginTop: 28, lineHeight: 1.3, maxWidth: 1000 }}>
                            {subtitle}
                        </div>
                    )}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#e9e9ea", borderTop: "1px solid #646464", paddingTop: 24 }}>
                    <span>{siteConfig.name}</span>
                    <span>{siteConfig.url.replace("https://", "")}</span>
                </div>
            </div>
        ),
        ogSize
    );
}
