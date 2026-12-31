"use client"

import { LazyMotion, domAnimation } from "framer-motion"
import type { ReactNode } from "react"

// The landing page only needs the basic DOM animation feature set.
export default function HomeMotion({ children }: { children: ReactNode }) {
    return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>
}
