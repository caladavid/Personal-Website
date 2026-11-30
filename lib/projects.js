// Single source of truth for project data.
// Used by the home cards, the /projects/[id] pages, the sitemap and /llms.txt.
// `featured` + `summary` control the home page cards (in array order).
// `type` labels the project on its page (vertical column).
// `tagline` is the one-line statement shown on the project title card and its page transition.

// `hidden: true` keeps a project's data here but takes it off the site
// (home, project pages, sitemap, llms.txt, numbering).
const allProjects = [
    {
        slug: "spoilersafe",
        title: "SpoilerSafe",
        type: "Browser extension",
        tagline: "Type the show's name. The spoilers go blurry.",
        role: "Fullstack Extension Developer",
        featured: true,
        summary: "SpoilerSafe is a browser extension designed to help you avoid spoilers on YouTube and Twitter.",
        description: "A browser extension that blurs spoilers on YouTube and Twitter/X based on keywords you choose.",
        technologies: ["TypeScript", "Chrome APIs", "DOM Manipulation"],
        problem: "Anyone who falls behind on a show risks getting spoiled by a thumbnail, a title, or a tweet before they've watched the episode. YouTube and Twitter/X keep feeding new content as you scroll, and no existing tool caught spoilers automatically across both platforms.",
        solution: "Users add keywords for the shows they're avoiding spoilers for, and the extension blurs any matching title, thumbnail, or post as soon as it loads, including content that appears while scrolling. Keywords sync across devices, update without a page refresh, and can be turned on or off per platform.",
        result: "Users can browse YouTube and Twitter/X normally again without scanning every title first or avoiding the apps altogether.",
        url: "https://spoilersafe.vercel.app/",
        videos: ["/videos/spoilersafe/spoilersafe.mp4"],
        videoPoster: "/images/projects/spoilersafe-poster.webp",
    },
    {
        slug: "astralea",
        title: "Astralea",
        type: "Web platform",
        tagline: "Every airing anime, filtered by season, genre and popularity.",
        role: "Frontend Developer",
        featured: true,
        summary: "Astralea is an intuitive platform that offers users a unique experience when exploring a wide variety of anime series.",
        description: "An anime exploration platform that helps users browse, search, and discover series, characters, and reviews with a smooth and modern interface.",
        technologies: ["Next.js", "TailwindCSS", "Jikan API"],
        problem: "Anime fans often struggle to find a clean, fast, and spoiler-free platform to browse seasonal content. Existing platforms were either too cluttered or lacked responsiveness and filtering options.",
        solution: "I built a dynamic anime discovery platform using Next.js and TailwindCSS, integrating the Jikan API to fetch real-time data from MyAnimeList. The frontend included filters by season, genre, and popularity, with dynamic routing for each anime detail page. Animations were implemented using Framer Motion to enhance user experience.",
        result: "A user-friendly anime discovery platform with detailed views and smooth performance.",
        url: "https://astralea.vercel.app/",
        github: "https://github.com/caladavid/astralea",
        images: ["/images/projects/astralea.webp"],
    },
    {
        slug: "chatelity",
        title: "Chatelity",
        type: "Real-time app",
        tagline: "Messages arrive once, in order, even when sockets race.",
        role: "Fullstack Developer",
        featured: true,
        summary: "Chatelity is a robust and scalable real-time chat application built with the MERN stack, Socket.io, and JWT.",
        description: "A real-time chat web application that allows users to send and receive messages instantly, manage sessions, and track who is online.",
        technologies: ["React", "NodeJs", "ExpressJs", "MongoDB", "Socket.io", "TailwindCSS"],
        problem: "There was a need to build a scalable real-time chat platform capable of handling multiple users simultaneously, with a modern UI and reliable socket communication for real-time updates.",
        solution: "I built the application using the MERN stack (MongoDB, Express.js, React, Node.js) and integrated Socket.io for real-time bidirectional communication. The frontend used React with Zustand for state management and a responsive design approach. Messages were stored in MongoDB with proper indexing for efficient querying.",
        result: "A fully functional real-time chat platform with online presence and secure login.",
        lessons_learned: "Managing real-time events at scale was a challenge. I resolved race conditions and message duplication by restructuring the socket event system with clear server-side state handling and acknowledgments.",
        url: "https://chatelity-mern-chat-app.onrender.com/",
        github: "https://github.com/caladavid/Chatelity-mern-chat-app",
        images: ["/images/projects/chatelity-3.png", "/images/projects/chatelity-4.png"],
    },
    {
        slug: "mp3vault",
        title: "MP3Vault",
        type: "Desktop app",
        tagline: "Paste a YouTube link, get a tagged MP3 with a clean name.",
        role: "Desktop Application Developer",
        featured: true,
        summary: "MP3Vault is a desktop application that enables you to effortlessly download music from YouTube and convert it to MP3 format.",
        description: "A desktop application that lets users download and convert YouTube videos to MP3 format with metadata editing and filename cleaning capabilities.",
        technologies: ["Python", "yt-dlp", "CustomTkinter", "mutagen", "threading"],
        problem: "Users needed a tool to download audio from YouTube videos while preserving metadata.",
        solution: "Developed a desktop application using Python and CustomTkinter that downloads and converts YouTube videos to MP3. It cleans filenames, extracts metadata, and supports multi-threaded downloads. Integrated yt-dlp and mutagen for processing.",
        result: "A robust tool for fast and clean YouTube audio downloads with proper formatting and metadata.",
        github: "https://github.com/caladavid/MP3Vault",
        images: ["/images/projects/mp3vault.png", "/images/projects/mp3vault-2.png"],
    },
    {
        slug: "crimereporter",
        title: "Crime Reporter",
        hidden: true,
        type: "Data dashboard",
        tagline: "News, scanned reports and incident data on one map.",
        role: "Fullstack Developer",
        featured: false,
        description: "A dashboard system that visualizes crime data and emerging threats, incorporating external sources like news articles and scanned reports.",
        technologies: ["React", "Chart.js", "OCR", "Scraping"],
        problem: "Authorities needed a way to analyze crime patterns and visualize incident data across locations.",
        solution: "Built a dashboard that fetches crime data, scrapes relevant news sources, and uses OCR for document digitization. Presented data through interactive maps and real-time alerts to support quicker decision-making.",
        result: "Enabled better crime trend analysis and faster response strategies through visual data insights.",
    },
];

export const projectsData = allProjects.filter((project) => !project.hidden);

export function getProjectBySlug(slug) {
    return projectsData.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
    return projectsData.filter((project) => project.featured);
}
