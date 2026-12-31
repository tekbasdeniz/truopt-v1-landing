"use client"

import { useEffect, useRef, type ReactNode } from "react"

// One small observer controller for server-rendered landing content. Decorative
// animations run in CSS; elements remain visible if JS or observers are unavailable.
export default function HomeMotion({ children }: { children: ReactNode }) {
    const root = useRef<HTMLElement>(null)

    useEffect(() => {
        const main = root.current
        if (!main || !("IntersectionObserver" in window)) return

        const sections = [...main.querySelectorAll<HTMLElement>("[data-ambient-section]")]
        const visible = new Set<Element>()
        const update = () => sections.forEach(section => {
            section.dataset.animationPaused = String(document.hidden || !visible.has(section))
        })
        const ambient = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.isIntersecting) visible.add(entry.target)
                else visible.delete(entry.target)
            }
            update()
        })
        // Never hide initially-visible or already-scrolled-to content on hydration.
        const reveals = [...main.querySelectorAll<HTMLElement>("[data-reveal]")]
        const reveal = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue
                const element = entry.target as HTMLElement
                element.dataset.revealState = "shown"
                reveal.unobserve(element)
            }
        })
        for (const section of sections) {
            const rect = section.getBoundingClientRect()
            if (rect.bottom > 0 && rect.top < window.innerHeight) visible.add(section)
            ambient.observe(section)
        }
        update()
        for (const element of reveals) {
            if (element.getBoundingClientRect().top >= window.innerHeight) {
                element.dataset.revealState = "pending"
                reveal.observe(element)
            }
        }
        document.addEventListener("visibilitychange", update)
        return () => {
            ambient.disconnect()
            reveal.disconnect()
            document.removeEventListener("visibilitychange", update)
            sections.forEach(section => delete section.dataset.animationPaused)
            reveals.forEach(element => delete element.dataset.revealState)
        }
    }, [])

    return <main ref={root} className="flex-grow">{children}</main>
}
