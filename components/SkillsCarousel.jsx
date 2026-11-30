"use client"

import { useEffect, useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { A11y, Autoplay, Keyboard } from "swiper/modules"
import NextjsSVG from "./svg/nextjsSVG"
import JsSVG from "./svg/jsSVG"
import PythonSvg from "./svg/PythonSVG"
import ReactSVG from "./svg/ReactSVG"
import TailwindSVG from "./svg/TailwindSVG"
import MySQLSVG from "./svg/MySQLSVG"
import LaravelSVG from "./svg/LaravelSVG"
import TypeScriptSVG from "./svg/TypeScriptSVG"
import VueSVG from "./svg/VueSVG"
import NodeSVG from "./svg/NodeSVG"
import MongoDBSVG from "./svg/MongoDBSVG"
import SupabaseSVG from "./svg/SupabaseSVG"
import N8nSVG from "./svg/N8nSVG"
import ClaudeSVG from "./svg/ClaudeSVG"

import "swiper/css"
import "swiper/css/a11y"

const skills = [
  { icon: JsSVG, label: "JavaScript" },
  { icon: TypeScriptSVG, label: "TypeScript" },
  { icon: ReactSVG, label: "React" },
  { icon: NextjsSVG, label: "Next.js" },
  { icon: VueSVG, label: "Vue" },
  { icon: NodeSVG, label: "Node.js" },
  { icon: TailwindSVG, label: "Tailwind CSS" },
  { icon: PythonSvg, label: "Python" },
  { icon: MongoDBSVG, label: "MongoDB" },
  { icon: MySQLSVG, label: "MySQL" },
  { icon: SupabaseSVG, label: "Supabase" },
  { icon: LaravelSVG, label: "Laravel" },
  { icon: N8nSVG, label: "n8n" },
  { icon: ClaudeSVG, label: "Claude" },
]

const SkillsCarousel = () => {
  const swiperRef = useRef(null)

  // Respect the OS "reduce motion" setting, including live changes.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => {
      const swiper = swiperRef.current
      if (!swiper?.autoplay) return
      if (media.matches) {
        swiper.autoplay.stop()
      } else {
        swiper.autoplay.start()
      }
    }
    apply()
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [])

  // Keyboard users: hold the carousel still while focus is inside it.
  const pauseOnFocus = () => {
    const autoplay = swiperRef.current?.autoplay
    if (autoplay?.running) autoplay.pause()
  }
  const resumeOnBlur = (event) => {
    if (event.currentTarget.contains(event.relatedTarget)) return
    const autoplay = swiperRef.current?.autoplay
    if (autoplay?.running && autoplay.paused) autoplay.resume()
  }

  return (
    <div>
      <p className="mb-4 text-lg">Here are a few technologies I&rsquo;ve been working with recently:</p>
      <div onFocus={pauseOnFocus} onBlur={resumeOnBlur}>
        <Swiper
          modules={[Autoplay, A11y, Keyboard]}
          wrapperTag="ul"
          onSwiper={(swiper) => { swiperRef.current = swiper }}
          slidesPerView={3}
          spaceBetween={24}
          breakpoints={{
            600: { slidesPerView: 4, spaceBetween: 40 },
            1024: { slidesPerView: 6, spaceBetween: 40 },
          }}
          loop
          grabCursor
          keyboard={{ enabled: true, onlyInViewport: true }}
          autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          a11y={{
            containerMessage: "Technologies I work with",
            slideLabelMessage: "{{index}} of {{slidesLength}}",
          }}
          className="text-lg text-center"
        >
          {skills.map((skill) => (
            <SwiperSlide key={skill.label} tag="li">
              <skill.icon width={56} className="hover:fill-orange transition-colors m-auto" aria-hidden="true" />
              <p>{skill.label}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default SkillsCarousel
