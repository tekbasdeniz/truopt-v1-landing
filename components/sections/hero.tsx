"use client"

import { useEffect, useState, type CSSProperties } from "react"
import { seededRandom, useAmbientVisibility } from "@/lib/ambient-animation"
import Link from "next/link"
import { Container } from "@/components/ui/container"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle2, ShieldAlert, Zap } from "lucide-react"
import { m } from "framer-motion"

import { useTranslations } from "next-intl"
import WaitlistButton from "../ui/waitlist-button"
import HowItWorksButton from "../ui/how-it-works-button"

const random = seededRandom(12345)
const floatingParticles = Array.from({ length: 25 }, () => ({
    x: random() * 100, y: random() * 100, size: random() * 3 + 1,
    duration: random() * 40 + 40, delay: random() * 8, drift: random() * 30 - 15,
}))
const bokehParticles = Array.from({ length: 15 }, () => ({
    x: random() * 100, y: random() * 100, size: random() * 40 + 20,
    duration: random() * 30 + 30, delay: random() * 8,
}))

const Hero = () => {
    const t = useTranslations('hero')
    const [mounted, setMounted] = useState(false)
    const sectionRef = useAmbientVisibility()

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <section ref={sectionRef} className="relative pt-32 md:pt-40 pb-20 overflow-hidden" id="product">
            {/* Dark Futuristic AI Control Center Background */}
            <div className="absolute inset-0 -z-10 bg-black">
                {/* Base Gradient Layer - Deep Space */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0f0f1a] to-background opacity-90" />

                {/* Faint Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#6b4cff08_1px,transparent_1px),linear-gradient(to_bottom,#6b4cff08_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />

                {/* Subtle Circuit Board Patterns - Fading In/Out */}
                <m.div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,#6b4cff05_0%,transparent_50%)]"
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <m.div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,#4f5dff05_0%,transparent_50%)]"
                    animate={{
                        opacity: [0.6, 0.3, 0.6],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 4,
                    }}
                />

                {/* Volumetric Light Rays */}
                <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#6b4cff] rounded-full blur-[150px] opacity-[0.08] mix-blend-screen" />
                <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#8a73ff] rounded-full blur-[140px] opacity-[0.06] mix-blend-screen" />
                <div className="absolute bottom-0 left-1/2 w-[700px] h-[700px] bg-[#4f5dff] rounded-full blur-[160px] opacity-[0.07] mix-blend-screen" />

                {/* Floating Neural Network Particles */}
                {floatingParticles.map(({ x, y, size, duration, delay, drift }, i) => (
                    <div
                        key={`particle-${i}`}
                        className="absolute rounded-full ambient-motion"
                        style={{
                            left: `${x}%`, top: `${y}%`, width: size, height: size,
                            background: `radial-gradient(circle, ${['#6b4cff', '#8a73ff', '#4f5dff'][i % 3]} 0%, transparent 70%)`,
                            filter: 'blur(1px)',
                            '--ambient-drift': `${drift}px`,
                            animation: `ambient-float ${duration}s ease-in-out ${delay}s infinite both`,
                        } as CSSProperties}
                    />
                ))}

                {/* Multi-Agent Communication Nodes - Glowing Orbs */}
                {[
                    { x: 15, y: 20 }, { x: 85, y: 25 }, { x: 30, y: 60 }, { x: 70, y: 65 },
                    { x: 20, y: 80 }, { x: 80, y: 75 }, { x: 50, y: 40 }, { x: 60, y: 85 }
                ].map((pos, i) => (
                    <div
                        key={`node-${i}`}
                        className="absolute w-2 h-2 rounded-full ambient-motion"
                        style={{
                            left: `${pos.x}%`, top: `${pos.y}%`,
                            background: 'radial-gradient(circle, #8a73ff 0%, transparent 70%)',
                            boxShadow: '0 0 20px #8a73ff40',
                            animation: `ambient-node 3s ease-in-out ${i * 0.4}s infinite both`,
                        }}
                    />
                ))}

                {/* Holographic Connection Lines Between Nodes */}
                {mounted && (
                    <svg className="absolute inset-0 w-full h-full opacity-20" style={{ mixBlendMode: 'screen' }}>
                        <defs>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#6b4cff" stopOpacity="0" />
                                <stop offset="50%" stopColor="#8a73ff" stopOpacity="0.6" />
                                <stop offset="100%" stopColor="#4f5dff" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <m.line
                            x1="15%" y1="20%" x2="30%" y2="60%"
                            stroke="url(#lineGradient)"
                            strokeWidth="1"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: [0, 1, 0], opacity: [0, 0.6, 0] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <m.line
                            x1="85%" y1="25%" x2="70%" y2="65%"
                            stroke="url(#lineGradient)"
                            strokeWidth="1"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: [0, 1, 0], opacity: [0, 0.6, 0] }}
                            transition={{ duration: 8, repeat: Infinity, delay: 2, ease: "easeInOut" }}
                        />
                        <m.line
                            x1="50%" y1="40%" x2="60%" y2="85%"
                            stroke="url(#lineGradient)"
                            strokeWidth="1"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: [0, 1, 0], opacity: [0, 0.6, 0] }}
                            transition={{ duration: 8, repeat: Infinity, delay: 4, ease: "easeInOut" }}
                        />
                    </svg>
                )}

                {/* Shimmering Energy Waves Behind Text Area */}
                <m.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px]"
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.05, 0.15, 0.05],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <div className="w-full h-full bg-gradient-to-r from-[#6b4cff] via-[#8a73ff] to-[#4f5dff] rounded-full blur-[100px]" />
                </m.div>

                {/* Cosmic Dust - Soft Bokeh Lights */}
                {bokehParticles.map(({ x, y, size, duration, delay }, i) => (
                    <div
                        key={`bokeh-${i}`}
                        className="absolute rounded-full ambient-motion"
                        style={{
                            left: `${x}%`, top: `${y}%`, width: size, height: size,
                            background: `radial-gradient(circle, ${['#6b4cff', '#8a73ff', '#4f5dff'][i % 3]}15 0%, transparent 70%)`,
                            filter: 'blur(20px)',
                            animation: `ambient-bokeh ${duration}s ease-in-out ${delay}s infinite both`,
                        }}
                    />
                ))}

                {/* Slow Parallax Movement Layer */}
                <m.div
                    className="absolute inset-0"
                    animate={{
                        backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                        duration: 60,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    style={{
                        backgroundImage: 'radial-gradient(circle at 20% 50%, #6b4cff03 0%, transparent 50%), radial-gradient(circle at 80% 50%, #4f5dff03 0%, transparent 50%)',
                        backgroundSize: '200% 200%',
                    }}
                />

                {/* Vignette for Text Safe Zone */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
            </div>

            <Container className="relative z-10">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                    <m.div
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm border-primary/20 bg-primary/10 text-primary">
                            {t('badge')}
                        </Badge>
                    </m.div>

                    <div className="relative w-full mb-6">
                        <m.div
                            className="absolute top-0 left-1/2 -translate-x-1/2 w-[150vw] h-px bg-gradient-to-r from-transparent via-[#6b4cff] to-transparent pointer-events-none"
                            animate={{ opacity: [0, 0.3, 0], scaleX: [0.5, 1, 0.5] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        />

                        <m.h1
                            initial={false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="py-4 leading-[1.2] text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 relative"
                        >
                            <span className="relative inline-block">
                                <span className="block">{t('titleLine1')}</span>
                                <span className="block">{t('titleLine2')}</span>
                                {/* Subtle Glitch Effect */}
                                <span className="absolute inset-0 bg-clip-text text-transparent bg-gradient-to-b from-accent to-primary">
                                    <span className="block">{t('titleLine1')}</span>
                                    <span className="block">{t('titleLine2')}</span>
                                </span>
                            </span>
                        </m.h1>

                        <m.div
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150vw] h-px bg-gradient-to-r from-transparent via-[#8a73ff] to-transparent pointer-events-none"
                            animate={{ opacity: [0, 0.3, 0], scaleX: [0.5, 1, 0.5] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </div>

                    <m.p
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl"
                    >
                        {t('subtitle')}
                    </m.p>

                    <m.div
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 w-full max-w-3xl mx-auto"
                    >
                        {[
                            { icon: Zap, text: t('proof1') },
                            { icon: ShieldAlert, text: t('proof2') },
                            { icon: CheckCircle2, text: t('proof3') },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-center text-center gap-2.5 px-5 py-3 bg-card/50 border border-border/50 backdrop-blur-md rounded-full whitespace-nowrap shadow-sm hover:border-primary/40 transition-colors">
                                <item.icon className="w-4.5 h-4.5 text-primary shrink-0" />
                                <span className="text-sm text-white/80 font-medium">{item.text}</span>
                            </div>
                        ))}
                    </m.div>

                    <m.div
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8"
                    >
                        <WaitlistButton>
                            {t('cta')}
                        </WaitlistButton>
                        <HowItWorksButton />

                    </m.div>

                    <m.p
                        initial={false}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="text-sm text-muted-foreground/60"
                    >
                        {t('trustLine')}
                    </m.p>
                </div>
            </Container>
        </section >
    )
}

export default Hero