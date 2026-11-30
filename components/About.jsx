import SkillsCarousel from "./SkillsCarousel"
import SectionHeading from "./SectionHeading"
import Wrapper from "./Wrapper"
import { siteConfig } from "@/lib/site"

// Computed at build time, so the number moves up with each deploy.
const yearsBuilding = new Date().getFullYear() - siteConfig.careerStartYear

const About = () => {
  return (
    <section id="about" className="pb-10 md:pb-16 scroll-mt-24">
      <Wrapper>
        <SectionHeading>About</SectionHeading>
        <div className="lg:text-xl flex flex-col gap-4">
          <p>Hey there! I&rsquo;m David Cala, and I enjoy simplifying complex things. I love building intuitive, responsive web apps that feel smooth and solve real problems. Whether it&rsquo;s a dynamic dashboard, a tool that automates repetitive tasks, or a clean user interface, I like turning ideas into things people can actually use.</p>
          <p>Over the past {yearsBuilding} years, I&rsquo;ve been building projects that help me grow as a developer. I&rsquo;ve tackled real challenges on my own, from design to implementation, learning how to ship things that actually work.</p>
          <p className="mb-4">Beyond writing code, I care about making things that make sense for the people who use them. I pay attention to details, but I never lose sight of the bigger picture. I&rsquo;m always looking for ways to automate the boring stuff, improve what&rsquo;s already there, and learn something new along the way.</p>
          <SkillsCarousel />
        </div>
      </Wrapper>
    </section>
  )
}

export default About
