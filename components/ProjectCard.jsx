import Link from "next/link"

// One project row: orange number, title, role. On hover an orange plate
// wipes in from the left in three hard steps, like a title card cut.
const ProjectCard = ({ slug, number, title, role }) => {
  return (
    <Link
      href={`/projects/${slug}`}
      className="project-row group relative isolate grid grid-cols-[44px_minmax(0,1fr)] md:grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-x-4 md:gap-x-6 px-2 md:px-4 py-7 md:py-11 border-b border-grey/30 uppercase hover:text-black focus-visible:text-black"
    >
      <span className="font-black text-orange text-3xl md:text-[44px] leading-none group-hover:text-black group-focus-visible:text-black">
        {number}
      </span>
      <span>
        <span className="block font-black leading-[.9] tracking-[-.015em] text-[clamp(34px,4.6vw,64px)] break-words">{title}</span>
        <span className="block mt-2.5 text-xs font-bold tracking-[.22em]">{role}</span>
      </span>
      <span className="hidden md:block text-sm font-bold tracking-[.14em]">View more</span>
    </Link>
  )
}

export default ProjectCard
