import Wrapper from './Wrapper'
import WorkCard from './WorkCard'
import SectionHeading from './SectionHeading'

const jobs = [
    {
        "title": "Celcom",
        "desc": [
            "Turned an open-source Vue email builder into the campaign editor that Flex clients use to build their emails, replacing a previous builder that didn't fit their needs: HTML and ZIP template import into editable blocks, Outlook and Gmail compatibility, per-recipient variables and a full security audit.",
            "Took Celcom's sites from no GEO (Generative Engine Optimization) to about 900 JSON-LD schemas, robots.txt and llms.txt served across 4 production WordPress sites, through a Node crawler, a CI-validated data repository and a WordPress plugin updated by signed webhook.",
            "Took over Runa Tarot, an AI tarot chat where 463 users have asked over 2,200 questions. Built its React and TypeScript frontend and admin panel, and moved AI calls, Mercado Pago payments and single sign-on server-side on Supabase Edge Functions.",
            "Provided ongoing support to developers and product teams, acting as a bridge between design and implementation."
        ],
        "rol": "Full-Stack Developer",
        "date": "Aug 2025 – Present",
        "location": "Remote",
        "url": "https://www.celcomlatam.com",
        "technologies": [
            "Vue",
            "React",
            "TypeScript",
            "Node.js",
            "Supabase",
            "WordPress",
            "PHP",
            "OpenAI API",
            "n8n"
        ]
    },
    {
        "title": "CleanerGDC",
        "desc": "Build a desktop app to automate repetitive Windows processes, centralize key tools, and reduce operational time for technical staff.",
        "rol": "Software Developer",
        "date": "May – July 2023",
        "location": "Gobierno del Distrito Capital",
        "url": "https://github.com/caladavid/CleanerGDC",
        "technologies": [
            "Python",
            "Tkinter",
        ]
    },
    {
        "title": "Arsertijo",
        "desc": "Designed and built a personal portfolio website for a graphic designer client. The goal was to create a modern, visually rich experience with smooth animations, fast performance, and responsive layout.",
        "rol": "Frontend Developer ",
        "date": "June – Aug 2023",
        "location": "Remote",
        "url": "https://arsertijo.netlify.app/",
        "technologies": [
            "Next.js",
            "TailwindCSS",
            "GSAP",
            "Framer Motion",
        ]
    },
]

const Work = () => {
    return (
        <section id='experience' className='pb-20 scroll-mt-24'>
            <Wrapper>
                <SectionHeading>Experience</SectionHeading>
                <div className='border-b border-black/80'>
                {
                    jobs.map((job) => (
                        <WorkCard
                                key={job.title}
                                date={job.date}
                                role={job.rol}
                                location={job.location}
                                title={job.title}
                                url={job.url}
                                desc={job.desc}
                                technologies={job.technologies}
                            />
                    ))
                }
                </div>
            </Wrapper>
        </section>
    )
}

export default Work