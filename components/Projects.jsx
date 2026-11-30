import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'
import { getFeaturedProjects } from '@/lib/projects'

const Projects = () => {
    const projects = getFeaturedProjects()

    return (
        <section id='projects' className='bg-black text-grey z-10 relative'>
            <div className="noiseBlack"></div>
            <div className='w-11/12 pb-20 mx-auto px-5 md:px-10 2xl:w-3/4 relative z-[2]'>
                <SectionHeading>Projects</SectionHeading>
                <ul className='border-t border-grey/30'>
                    {projects.map((project, index) => (
                        <li key={project.slug}>
                            <ProjectCard
                                slug={project.slug}
                                number={String(index + 1).padStart(2, '0')}
                                title={project.title}
                                role={project.role}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Projects
