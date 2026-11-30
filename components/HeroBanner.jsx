import Wrapper from "./Wrapper"

const HeroBanner = () => {
    return (
        <section>
            <Wrapper>
                <div className="pt-16 md:pt-28 lg:pt-36 pb-10">
                    <h1 className="break-words font-black uppercase leading-[.86] tracking-[-.015em] text-[clamp(52px,11.5vw,184px)]">
                        <span className="block">Full Stack</span>
                        {/* the one tilted word on the site */}
                        <span className="block w-fit text-orange -rotate-[4deg] origin-bottom-left mt-[.1em]">Developer.</span>
                    </h1>

                    <div className="grid sm:grid-cols-2 gap-6 sm:gap-14 border-t border-black/80 mt-16 md:mt-24 pt-9">
                        <h2 className="font-bold uppercase leading-tight text-2xl lg:text-3xl xl:text-4xl">Making the web work for you.</h2>
                        <p className="text-lg xl:text-2xl text-black/80">I build thoughtful web experiences that solve real problems.</p>
                    </div>
                </div>
            </Wrapper>
        </section>
    )
}

export default HeroBanner
