// Section title used across the home: heavy uppercase title ending in an orange full stop.
const SectionHeading = ({ children, id, className = "" }) => {
    return (
        <div id={id} className={`pt-20 md:pt-28 pb-8 md:pb-12 scroll-mt-24 ${className}`}>
            <h2 className="break-words font-black uppercase leading-[.86] tracking-[-.015em] text-[clamp(40px,8.5vw,128px)]">
                {children}<span className="text-orange">.</span>
            </h2>
        </div>
    )
}

export default SectionHeading
