import Wrapper from './Wrapper'
import WorkCard from './WorkCard'
import SectionHeading from './SectionHeading'

const jobs = [
    {
        "title": "Celcom",
        "desc": [
            "Led the adaptation of an open-source Email Builder solution to meet Celcom's specific requirements.",
            "Took over the continuous development of a tarot services web platform integrating AI technologies.",
            "Designed and implemented an automated GEO (Generative Engine Optimization) pipeline to automatically generate, validate, and serve structural metadata (JSON-LD, robots, LLMs) across WordPress sites, ensuring they are optimized for AI search engines.",
            "Provided ongoing support to developers and product teams, acting as a bridge between design and implementation."
        ],
        "rol": "Full-Stack Developer",
        "date": "Aug 2025 – Present",
        "location": "Remote",
        "url": "https://www.celcomlatam.com",
        "technologies": [
            "Vue",
            "React",
            "Supabase",
            "Wordpress",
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