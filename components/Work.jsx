import React from 'react'
import Wrapper from './Wrapper'
import WorkCard from './WorkCard'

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
            "GSAP",
        ]
    },
]

const Work = () => {
    return (
        <section className='pb-20'>
            <Wrapper>
                <h1 id='experience' className="font-semibold uppercase text-5xl sm:text-7xl md:text-8xl lg:text-8xl pt-20 pb-9">My Experience</h1>
                {
                    jobs.map((job, index) => (
                        <div key={index} className='flex pb-4'>
                            <WorkCard
                                date={job.date}
                                role={job.rol}
                                location={job.location}
                                title={job.title}
                                url={job.url}
                                desc={job.desc}
                                technologies={job.technologies}
                            />
                        </div>
                    ))
                }
            </Wrapper>
        </section>
    )
}

export default Work