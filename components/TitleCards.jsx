"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { projectsData } from "@/lib/projects"

// Monogatari-style title cards with hard cuts.
// - Opening a project page:        number -> black title card -> orange statement
// - Coming back home from another page (a project, the 404):
//                                  black title card -> orange statement, named after
//                                  the home section the link points to.
// Moving around inside the home never plays them, and neither does the first page load.
// Mounted once in app/layout.jsx; the sequence is keyed by pathname, so it only
// replays when the page itself changes.

let isFirstPaint = true

// The URL hash is not updated yet when the new page first renders, so remember
// the href of the last link clicked and read the target section from it.
let lastClickedHref = ""

const pad2 = (n) => String(n).padStart(2, "0")

const HOME_SECTIONS = {
    "": { title: "David Cala", statement: "Making the web work for you." },
    about: { title: "About", statement: "I enjoy simplifying complex things." },
    experience: { title: "Experience", statement: "From desktop tools to AI pipelines." },
    projects: { title: "Projects", statement: "Browser extensions, web platforms, real-time apps and desktop tools." },
    contact: { title: "Contact", statement: "Ready to bring your ideas to life?" },
}

function cardsFor(pathname) {
    if (pathname === "/") {
        const href = lastClickedHref || window.location.href
        const section = new URL(href, window.location.origin).hash.slice(1)
        return HOME_SECTIONS[section] ?? HOME_SECTIONS[""]
    }
    const match = pathname.match(/^\/projects\/([^/]+)/)
    if (match) {
        const index = projectsData.findIndex((p) => p.slug === match[1])
        if (index === -1) return null
        const project = projectsData[index]
        return {
            number: pad2(index + 1),
            title: project.title,
            statement: project.tagline ?? project.description,
        }
    }
    return null
}

const FULL = [
    { kind: "number", ms: 180 },
    { kind: "title", ms: 560 },
    { kind: "statement", ms: 680 },
]
const NO_NUMBER = FULL.slice(1)
const REDUCED = [{ kind: "title", ms: 500 }]

const Sequence = ({ pathname }) => {
    const [cards] = useState(() => (isFirstPaint || typeof window === "undefined" ? null : cardsFor(pathname)))
    const [steps] = useState(() => {
        if (typeof window === "undefined") return FULL
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return REDUCED
        return cards?.number ? FULL : NO_NUMBER
    })
    const [step, setStep] = useState(0)

    useEffect(() => {
        isFirstPaint = false
    }, [])

    useEffect(() => {
        if (!cards || step >= steps.length) return
        const timer = setTimeout(() => setStep((s) => s + 1), steps[step].ms)
        return () => clearTimeout(timer)
    }, [cards, step, steps])

    if (!cards || step >= steps.length) return null

    const { kind } = steps[step]
    const fade = steps === REDUCED ? " title-card--fade" : ""

    return (
        <div className={`title-card title-card--${kind}${fade}`} aria-hidden="true">
            {kind === "number" && <span className="title-card__number">{cards.number}</span>}
            {kind === "title" && (
                <p className="title-card__title">
                    {cards.title}
                    <span className="text-orange">.</span>
                </p>
            )}
            {kind === "statement" && <p className="title-card__statement">{cards.statement}</p>}
        </div>
    )
}

const TitleCards = () => {
    const pathname = usePathname()

    useEffect(() => {
        const remember = (event) => {
            const link = event.target.closest?.("a[href]")
            lastClickedHref = link ? link.href : ""
        }
        // capture phase: runs before Next's Link starts the navigation
        document.addEventListener("click", remember, true)
        return () => document.removeEventListener("click", remember, true)
    }, [])

    return <Sequence key={pathname} pathname={pathname} />
}

export default TitleCards
