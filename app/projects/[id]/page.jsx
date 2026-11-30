import BackSVG from "@/components/svg/BackSVG";
import Wrapper from "@/components/Wrapper";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";
import { getProjectBySlug, projectsData } from "@/lib/projects";

export function generateStaticParams() {
    return projectsData.map((project) => ({ id: project.slug }));
}

const addSeparation = (text, currentIndex, totalLengthOfArray) => {
    if (currentIndex === totalLengthOfArray - 1) {
        return text;
    } else {
        const newText = `${text} / `
        return newText
    }
}

export async function generateMetadata({ params }) {
    const { id } = await params
    const project = getProjectBySlug(id)
    if (!project) return {}

    const title = `${project.title} | ${siteConfig.name}`
    const path = `/projects/${project.slug}`

    return {
        title,
        description: project.description,
        alternates: { canonical: path },
        openGraph: {
            type: "article",
            url: path,
            title,
            description: project.description,
            siteName: siteConfig.title,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: project.description,
        },
    }
}

const Page = async ({ params }) => {
    const { id } = await params
    const project = getProjectBySlug(id)
    if (!project) notFound()

    const projectSchema = getProjectSchema(project)

    return (
        <section className="h-full pb-20 ">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
            />
            <div className="w-full bg-black text-white py-10 mb-4 ">
                <Wrapper newClass="max-w-[1024px]">
                    <Link href={"/"} className="flex hover:ml-4 transition-all w-fit">
                        <BackSVG className="w-6" />
                        Back
                    </Link>
                    <h1 className="font-semibold uppercase text-5xl sm:text-7xl md:text-8xl lg:text-8xl pt-20">{project.title}</h1>
                    <p className="pt-4 pb-20">{project.description}</p>
                </Wrapper>
            </div>
            <Wrapper newClass="max-w-[1024px]">
                <div className="grid md:grid-cols-2 sm:grid-rows-2 py-10 gap-4 text-base">
                    <div className="">
                        <span className="text-black font-semibold">Role</span>
                        <p>{project.role}</p>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-black font-semibold">Stack</span>
                        <span className="">
                            {
                                project.technologies && project.technologies.map((tech, index, array) => (
                                    <span key={index} className="">
                                        {
                                            addSeparation(tech, index, array.length)
                                        }
                                    </span>
                                ))
                            }
                        </span>
                    </div>
                    {
                        project.url && (
                            <div className="flex flex-col">
                                <span className="text-black font-semibold">Live Site</span>
                                <a className="underline w-fit" href={project.url} rel="noopener noreferrer" target="_blank" >{project.title}</a>
                            </div>
                        )
                    }
                    {
                        project.github && (
                            <div className="flex flex-col">
                                <span className="text-black font-semibold">Github</span>
                                <a className="underline w-fit" href={project.github} rel="noopener noreferrer" target="_blank" >{project.title}</a>
                            </div>
                        )
                    }
                </div>

                <div className="flex gap-4 pb-10 text-base">

                    <div className="flex flex-col  gap-6 w-full pb-4">
                        <div className="flex flex-col  gap-2 w-full pb-4">
                            <h2 className="text-black font-semibold text-xl">Challenge</h2>
                            <p className="">{project.problem}</p>
                        </div>

                        <div className="flex flex-col gap-2 w-full pb-4">
                            <h2 className="text-black font-semibold text-xl">Technical Solution</h2>
                            <p className="">{project.solution}</p>
                        </div>

                        {project.result && (
                            <div className="flex flex-col gap-2 w-full pb-4">
                                <h2 className="text-black font-semibold text-xl">Result</h2>
                                <p>{project.result}</p>
                            </div>
                        )}

                        {project.lessons_learned && (
                            <div className="flex flex-col gap-2 w-full pb-4">
                                <h2 className="text-black font-semibold text-xl">Lessons Learned</h2>
                                <p>{project.lessons_learned}</p>
                            </div>
                        )}
                    </div>
                </div>
                <div className="h-full w-full flex flex-col items-center gap-4">
                    {project.images && project.images.length > 0 ? (
                        project.images.map((imagePath, index) => {
                            return (
                                <Image
                                    key={index}
                                    src={imagePath} // <-- Aquí se usa la ruta como string
                                    width={1000}
                                    height={800}
                                    alt={`${project.title} screenshot ${index + 1}`}
                                    className="rounded-lg"
                                    style={{ height: 'auto' }}
                                />
                            );
                        })
                    ) : null}
                    {project.videos && project.videos.length > 0 ? (
                        project.videos.map((videoPath, index) => {
                            return (
                                <video
                                    key={index}
                                    src={videoPath}
                                    poster={project.videoPoster}
                                    preload="none"
                                    playsInline
                                    controls
                                    className="rounded-lg w-full max-w-[1000px]"
                                />
                            );
                        })
                    ) : null}
                    {(!project.images || project.images.length === 0) && (!project.videos || project.videos.length === 0) && (
                        <p>No images available for this project.</p>
                    )}
                </div>


            </Wrapper>

        </section>
    )
}

export default Page