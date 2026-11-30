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

const caption = "text-xs font-bold tracking-[.22em] uppercase"
const heavy = "font-black uppercase leading-[.86] tracking-[-.015em]"

// Problem / solution / result: white, orange, white, all with black text.
const Card = ({ tone, label, title, children }) => {
    const tones = {
        white: "bg-white",
        orange: "bg-orange",
    }
    return (
        <article className={`${tones[tone]} text-black p-6 md:p-10 flex flex-col gap-3 md:min-h-[300px]`}>
            <p className={`${caption} text-black/70`}>{label}</p>
            <h2 className={`${heavy} text-4xl md:text-5xl`}>{title}.</h2>
            <div className="text-lg leading-relaxed">{children}</div>
        </article>
    )
}

const Fact = ({ label, children }) => (
    <div className="bg-grey px-4 py-4 md:py-5 flex flex-col gap-1.5 min-w-0">
        <span className={`${caption} text-orange tracking-[.16em]`}>{label}</span>
        <span className="text-xs font-bold tracking-[.16em] uppercase text-black">{children}</span>
    </div>
)

const ExternalLink = ({ href, children }) =>
    href ? (
        <a className="underline underline-offset-2 hover:text-orange" href={href} target="_blank" rel="noopener noreferrer">
            {children} ↗
        </a>
    ) : (
        <span className="text-textGrey">Not public</span>
    )

const Media = ({ project }) => {
    if (project.videos?.length) {
        return (
            <video
                src={project.videos[0]}
                poster={project.videoPoster}
                preload="none"
                playsInline
                controls
                className="w-full aspect-video object-cover bg-black"
            />
        )
    }
    if (project.images?.length) {
        return (
            <Image
                src={project.images[0]}
                width={1600}
                height={900}
                priority
                alt={`${project.title} screenshot`}
                className="w-full aspect-video object-cover bg-black"
            />
        )
    }
    return null
}

const Page = async ({ params }) => {
    const { id } = await params
    const project = getProjectBySlug(id)
    if (!project) notFound()

    const index = projectsData.indexOf(project)
    const next = projectsData[(index + 1) % projectsData.length]
    const hasMedia = Boolean(project.videos?.length || project.images?.length)
    // The first image fills the main frame unless a video took it.
    const extraImages = project.images?.slice(project.videos?.length ? 0 : 1) ?? []
    const projectSchema = getProjectSchema(project)

    return (
        <section>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
            />

            {/* Title card: L layout, title on the left, vertical column on the right */}
            <div className="bg-black text-white">
                <Wrapper newClass="grid md:grid-cols-[minmax(0,1fr)_auto] gap-8 md:gap-10 py-12 md:py-24">
                    <div className="flex flex-col gap-6 min-w-0">
                        <Link href="/#projects" className={`${caption} text-orange w-fit hover:text-white transition-colors relative z-10 py-2 -my-2 mb-2`}>
                            ← Back to projects
                        </Link>
                        <h1 className={`${heavy} text-[clamp(38px,11vw,184px)] break-words`}>
                            {project.title}<span className="text-orange">.</span>
                        </h1>
                        <div className="h-1 bg-white w-full max-w-[720px]" aria-hidden="true"></div>
                        <p className="max-w-[46ch] text-lg md:text-xl text-grey">{project.description}</p>
                    </div>
                    <p
                        className="hidden md:flex flex-col items-start [writing-mode:vertical-rl] border-l-4 border-white pl-4 font-black uppercase text-[clamp(32px,4vw,60px)] leading-none"
                        aria-hidden="true"
                    >
                        {project.type}
                    </p>
                    <p className={`${caption} md:hidden border-t-4 border-white pt-3`} aria-hidden="true">
                        {project.type}
                    </p>
                </Wrapper>
            </div>
            <div className="h-3 bg-orange" aria-hidden="true"></div>

            <Wrapper newClass="py-12 md:py-20">
                {/* Screenshot */}
                {hasMedia && (
                    <figure className="m-0">
                        <Media project={project} />
                        <figcaption className={`${caption} pt-3 text-orange`}>{project.title}</figcaption>
                    </figure>
                )}

                {/* Facts row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-black/80 border border-black/80 mt-6">
                    <Fact label="Role">{project.role}</Fact>
                    <Fact label="Stack">{project.technologies?.join(" / ")}</Fact>
                    <Fact label="Live site"><ExternalLink href={project.url}>Visit</ExternalLink></Fact>
                    <Fact label="Code"><ExternalLink href={project.github}>GitHub</ExternalLink></Fact>
                </div>
            </Wrapper>

            {/* Cut: one line, full width, between the facts and the story */}
            {project.tagline && (
                <div className="bg-black text-white">
                    <Wrapper newClass="py-16 md:py-28">
                        <p className={`${caption} text-orange mb-5`}>{project.title}</p>
                        <p className={`${heavy} normal-case text-[clamp(40px,7vw,112px)] max-w-[16ch]`}>
                            {project.tagline.replace(/\.$/, "")}<span className="text-orange">.</span>
                        </p>
                    </Wrapper>
                </div>
            )}

            <Wrapper newClass="py-12 md:py-20">
                {/* Problem / built / result */}
                <div className="grid md:grid-cols-3 gap-[2px]">
                    <Card tone="white" label="Problem" title="Problem"><p>{project.problem}</p></Card>
                    <Card tone="orange" label="Solution" title="Built"><p>{project.solution}</p></Card>
                    {project.result && <Card tone="white" label="Result" title="Result"><p>{project.result}</p></Card>}
                </div>

                {project.lessons_learned && (
                    <div className="mt-[2px] bg-[#1d2123] border border-orange/45 text-white p-6 md:p-10 grid md:grid-cols-[200px_minmax(0,1fr)] gap-3 md:gap-6">
                        <span className={`${caption} text-orange`}>Lesson learned</span>
                        <p className="text-lg md:text-xl max-w-[66ch]">{project.lessons_learned}</p>
                    </div>
                )}

                {extraImages.length > 0 && (
                    <div className={`grid gap-[2px] mt-12 ${extraImages.length > 1 ? "md:grid-cols-2" : ""}`}>
                        {extraImages.map((src, i) => (
                            <Image
                                key={src}
                                src={src}
                                width={1400}
                                height={900}
                                alt={`${project.title} screenshot ${i + 2}`}
                                className="w-full h-auto bg-black"
                            />
                        ))}
                    </div>
                )}
                {/* Closing call to action */}
                <div className="mt-16 md:mt-24 grid md:grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
                    <p className={`${heavy} text-[clamp(34px,4.6vw,64px)]`}>
                        Have something like this in mind<span className="text-orange">?</span>
                    </p>
                    <Link
                        href="/#contact"
                        className="w-fit bg-orange text-white px-8 py-4 font-bold uppercase tracking-[.12em] text-sm hover:bg-black transition-colors"
                    >
                        Let&rsquo;s talk →
                    </Link>
                </div>
            </Wrapper>

            {/* Next project */}
            <Wrapper>
                <Link
                    href={`/projects/${next.slug}`}
                    className="group flex justify-between items-end gap-4 border-t-2 border-orange pt-7 pb-16 md:pb-24"
                >
                    <span className="min-w-0">
                        <span className={`${caption} text-orange`}>Next project</span>
                        <span className={`${heavy} block mt-4 text-[clamp(32px,8.5vw,120px)] break-words group-hover:text-orange transition-colors`}>
                            {next.title}<span className="text-orange group-hover:text-black">.</span>
                        </span>
                    </span>
                    <span className="text-orange text-4xl font-bold" aria-hidden="true">→</span>
                </Link>
            </Wrapper>
        </section>
    )
}

export default Page
