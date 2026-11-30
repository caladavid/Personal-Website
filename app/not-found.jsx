import Link from "next/link"
import Wrapper from "@/components/Wrapper"
import BackSVG from "@/components/svg/BackSVG"
import { getFeaturedProjects } from "@/lib/projects"

export const metadata = {
    title: "Page not found | David Cala",
    robots: { index: false },
}

export default function NotFound() {
    const projects = getFeaturedProjects()

    return (
        <section className="pb-20">
            <div className="noise"></div>
            <Wrapper>
                <div className="border-t-[1px] border-black/80 pt-10">
                    <p className="text-orange font-semibold text-xl lg:text-2xl uppercase">Error 404</p>
                    <h1 className="font-semibold uppercase text-6xl min-[490px]:text-8xl md:text-9xl lg:text-[10rem] leading-none py-10">
                        Lost in<br /> the code
                    </h1>
                    <p className="text-black/80 lg:text-xl max-w-2xl">
                        The page you&rsquo;re looking for doesn&rsquo;t exist or was moved.
                        Let&rsquo;s get you back on track.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-10">
                        <Link
                            href="/"
                            className="group flex items-center justify-center gap-2 bg-orange hover:bg-[#c94d20] text-grey font-semibold uppercase rounded-md py-4 px-8 transition-colors"
                        >
                            <BackSVG className="w-6 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                            Back home
                        </Link>
                        <Link
                            href="/#contact"
                            className="flex items-center justify-center border-2 border-black/80 hover:border-orange hover:text-orange font-semibold uppercase rounded-md py-4 px-8 transition-colors"
                        >
                            Contact me
                        </Link>
                    </div>
                </div>

                <div className="pt-20">
                    <h2 className="font-semibold uppercase text-xl mb-4">Or check out a project</h2>
                    <ul className="flex flex-col">
                        {projects.map((project) => (
                            <li key={project.slug}>
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="flex justify-between items-baseline gap-4 border-b-[1px] border-black/20 py-4 hover:text-orange hover:pl-2 transition-all"
                                >
                                    <span className="font-semibold uppercase text-2xl">{project.title}</span>
                                    <span className="text-sm md:text-base text-black/60 text-right">{project.role}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </Wrapper>
        </section>
    )
}
