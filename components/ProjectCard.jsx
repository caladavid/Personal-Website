import Image from "next/image"
import Link from "next/link"

const ProjectCard = ({ slug, title, number, info = [], src, desc }) => {
  const href = `/projects/${slug}`

  return (
    <div>
      {/* Desktop */}
      <Link
        href={href}
        className="w-full border-b-[1px] hover:bg-[#212425] hidden md:block transition-all py-6 px-4 md:p-12 lg:p-16 border-grey/80"
      >
        <div className="flex w-full justify-between uppercase">
          <div className="hidden sm:block mt-4 pr-4 sm:pr-8 md:pr-10 lg:pr-16 xl:pr-20 text-orange min-w-min">
            <span className="text-xl lg:text-2xl font-semibold">{number}</span>
          </div>
          <div className="w-full sm:w-3/5 md:w-[60%] min-[1060px]:w-3/4 flex flex-col">
            <h3 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold mb-4">{title}</h3>
            <span className="flex gap-3 mb-2">
              {info.map((item) => (
                <span key={item} className="text-sm md:text-lg">{item}</span>
              ))}
            </span>
          </div>
          <div className="hidden min-[350px]:block text-right">
            <span className="font-semibold text-sm md:text-lg">VIEW MORE</span>
          </div>
        </div>
      </Link>

      {/* Mobile */}
      <Link href={href} className="md:hidden block bg-[#212425] hover:bg-[#363a3b] p-6">
        <Image
          src={src}
          alt={`${title} preview`}
          className="w-full h-auto object-cover 2xl:max-h-[610px]"
        />
        <div className="flex w-full flex-col py-4">
          <h3 className="text-orange uppercase text-2xl font-semibold mb-4">{title}</h3>
          <p className="py-4">{desc}</p>
        </div>
      </Link>
    </div>
  )
}

export default ProjectCard
