"use client"

import { useEffect, useRef } from "react"

// Stable decorative positions across server rendering and hydration.
export function seededRandom(seed: number) {
    return () => {
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
        return seed / 4294967296
    }
}

export function useAmbientVisibility() {
    const ref = useRef<HTMLElement>(null)
    useEffect(() => {
        const section = ref.current
        if (!section || !("IntersectionObserver" in window)) return

        let inView = false
        const update = () => {
            section.dataset.animationPaused = String(!inView || document.hidden)
        }
        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting
            update()
        })
        observer.observe(section)
        document.addEventListener("visibilitychange", update)
        return () => {
            observer.disconnect()
            document.removeEventListener("visibilitychange", update)
        }
    }, [])
    return ref
}
