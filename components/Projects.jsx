import React from 'react'
import ProjectCard from './ProjectCard'
import { getFeaturedProjects } from '@/lib/projects'
import Chatelity from "../public/images/Chatelity.png"
import MP3Vault from "../public/images/projects/mp3vault.png"
import SpoilSafe from "../public/images/projects/spoilersafe3.png"
import Astralea from "../public/images/projects/astralea.webp"

// Card cover images are static imports (Next.js reads their size at build time).
// Keyed by project slug from lib/projects.js.
const covers = {
    spoilersafe: SpoilSafe,
    astralea: Astralea,
    chatelity: Chatelity,
    mp3vault: MP3Vault,
}

const Projects = () => {
    const projects = getFeaturedProjects()

    return (
        <section id='projects' className='bg-black text-grey z-10 relative '>
            <div className="noiseBlack"></div>
            <div className='w-11/12 pb-20 mx-auto px-5 md:px-10 2xl:w-3/4'>
                <h2 className="break-words font-semibold uppercase text-5xl sm:text-7xl md:text-8xl lg:text-8xl py-20">Projects</h2>
                <div className='flex flex-col gap-8'>
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.slug}
                            slug={project.slug}
                            number={String(index + 1).padStart(2, '0')}
                            title={project.title}
                            info={[project.role]}
                            src={covers[project.slug]}
                            desc={project.summary}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
