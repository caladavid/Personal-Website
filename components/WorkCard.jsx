// One job row: date on the left, role · company, location underneath,
// bullet points with orange markers, technologies as outlined tags.
const WorkCard = ({ url, date, title, location, desc, technologies, role }) => {
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid md:grid-cols-[170px_minmax(0,1fr)] gap-2 md:gap-5 py-7 md:py-8 border-t border-black/80 hover:bg-white/40 transition-colors"
        >
            <span className="text-base pt-1">{date}</span>
            <div>
                <h3 className="font-bold text-2xl leading-tight">
                    {role.trim()} · <span className="group-hover:text-orange transition-colors">{title}</span>
                </h3>
                <span className="block mt-1 text-textGrey">{location}</span>
                {Array.isArray(desc) ? (
                    <ul className="list-disc marker:text-orange pl-5 mt-3 mb-4 flex flex-col gap-1 max-w-[76ch]">
                        {desc.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                ) : (
                    <p className="mt-3 mb-4 max-w-[76ch]">{desc}</p>
                )}
                <ul className="flex flex-wrap gap-1.5">
                    {technologies?.map((tech) => (
                        <li key={tech} className="border border-black px-2.5 py-0.5 text-[13px] font-bold tracking-[.08em] uppercase">
                            {tech}
                        </li>
                    ))}
                </ul>
            </div>
        </a>
    )
}

export default WorkCard
