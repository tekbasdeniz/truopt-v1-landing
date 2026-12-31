import type { CSSProperties } from "react"
import { Container } from "@/components/ui/container"
import { Sparkles, Brain, Zap, Rocket } from "lucide-react"
import { useTranslations } from "next-intl"
import WaitlistButton from "../ui/waitlist-button"
import DemoVideo from "../ui/demo-video"
import { seededRandom } from "@/lib/ambient-animation"

const random = seededRandom(67890)
const particles = Array.from({ length: 8 }, (_, id) => ({
    id, x: random() * 100, y: random() * 100, size: random() * 3 + 1,
    duration: random() * 20 + 15, delay: random() * 5,
}))

const HowItWorks = () => {
    const t = useTranslations('howItWorks')
    const tNav = useTranslations('nav')
    const steps = [
        {
            icon: Sparkles,
            title: t('step1Title'),
            description: t('step1Desc'),
            gradient: "from-blue-500/20 to-cyan-500/20",
            iconColor: "text-blue-400",
            glowColor: "shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)]",
        },
        {
            icon: Brain,
            title: t('step2Title'),
            description: t('step2Desc'),
            gradient: "from-purple-500/20 to-pink-500/20",
            iconColor: "text-purple-400",
            glowColor: "shadow-[0_0_40px_-10px_rgba(168,85,247,0.5)]",
        },
        {
            icon: Zap,
            title: t('step3Title'),
            description: t('step3Desc'),
            gradient: "from-amber-500/20 to-orange-500/20",
            iconColor: "text-amber-400",
            glowColor: "shadow-[0_0_40px_-10px_rgba(251,191,36,0.5)]",
        },
        {
            icon: Rocket,
            title: t('step4Title'),
            description: t('step4Desc'),
            gradient: "from-green-500/20 to-emerald-500/20",
            iconColor: "text-green-400",
            glowColor: "shadow-[0_0_40px_-10px_rgba(34,197,94,0.5)]",
        },
    ]

    return (
        <section data-ambient-section data-animation-paused="true" id="how-it-works" className="py-32 relative overflow-hidden bg-secondary/20">
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />

                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="absolute rounded-full bg-primary/20 ambient-motion"
                        style={{
                            left: `${particle.x}%`, top: `${particle.y}%`,
                            width: particle.size, height: particle.size,
                            animation: `ambient-demo ${particle.duration}s ease-in-out ${particle.delay}s infinite both`,
                        }}
                    />
                ))}
            </div>

            <Container>
                <div
                    data-reveal="slide" style={{ "--reveal-duration": "0.6s", "--reveal-delay": "0s", "--reveal-y": "20px", "--reveal-opacity": "1" } as CSSProperties}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                        <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                        <span className="text-sm font-medium text-primary">{t('badge')}</span>
                    </div>
                    
                    {/* BAŞLIK */}
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40">
                        {t('title')}
                    </h2>

                    {/* VİDEO */}
                    <div className="w-full max-w-4xl mx-auto my-10 relative rounded-2xl overflow-hidden shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] border border-primary/20 bg-background/50" id="demo-video">
                        <DemoVideo />
                    </div>

                    {/* ALT BAŞLIK */}
                    <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                        {t('subtitle')}
                    </p>
                </div>

                <div className="relative max-w-7xl mx-auto">
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                        <div
                            className="absolute inset-0 bg-gradient-to-r from-primary/60 to-accent/60"
                            data-reveal="scale" style={{ "--reveal-duration": "2s", "--reveal-delay": `${0.5}s`, "--reveal-y": "0px", "--reveal-opacity": "1" } as CSSProperties}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                data-reveal="slide" style={{ "--reveal-duration": "0.5s", "--reveal-delay": `${index * 0.15}s`, "--reveal-y": "30px", "--reveal-opacity": "1" } as CSSProperties}
                                className="relative group"
                            >
                                <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-xl border border-primary/30 flex items-center justify-center z-10">
                                    <span className="text-sm font-bold text-primary">{index + 1}</span>
                                </div>

                                <div className={`relative h-full p-8 rounded-2xl bg-gradient-to-br ${step.gradient} backdrop-blur-xl border border-border/50 hover:border-primary/50 transition-all duration-500 ${step.glowColor} hover:scale-105`}>
                                    <div
                                        className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary ambient-motion"
                                        style={{ animation: `card-dot 2s ease-in-out ${index * 0.3}s infinite both` }}
                                    />

                                    <div className="relative mb-6">
                                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-background/50 to-background/30 backdrop-blur-sm border border-border/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                            <step.icon className={`w-8 h-8 ${step.iconColor}`} />
                                        </div>
                                        <div className={`absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 ${step.iconColor.replace('text-', 'bg-')}`} />
                                    </div>

                                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {step.description}
                                    </p>

                                    <div className="mt-6 flex items-center gap-2">
                                        <div className="flex gap-1">
                                            {[0, 1, 2].map((i) => (
                                                <div
                                                    key={i}
                                                    className={`ambient-motion w-1.5 h-1.5 rounded-full ${step.iconColor.replace('text-', 'bg-')}`}
                                                    style={{ animation: `demo-dot 1.5s ease-in-out ${i * 0.2 + index * 0.1}s infinite both` }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {index < steps.length - 1 && (
                                    <div className="lg:hidden flex justify-center my-4">
                                        <div
                                            data-reveal="slide" style={{ "--reveal-duration": "0.3s", "--reveal-delay": `${index * 0.15 + 0.3}s`, "--reveal-y": "-10px", "--reveal-opacity": "0.5" } as CSSProperties}
                                            className="text-primary/50"
                                        >
                                            ↓
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div
                    data-reveal="slide" style={{ "--reveal-duration": "0.6s", "--reveal-delay": `${0.8}s`, "--reveal-y": "20px", "--reveal-opacity": "1" } as CSSProperties}
                    className="text-center mt-20"
                >
                    <div className="inline-flex flex-col items-center gap-6 p-8 rounded-3xl bg-card/20 backdrop-blur-2xl border border-primary/20 shadow-xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent rounded-3xl" />
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl" />

                        <div className="flex items-center gap-3 relative z-10">
                            <div
                                className="ambient-motion" style={{ animation: "demo-spin 20s linear infinite both" }}
                            >
                                <Sparkles className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold">{t('cta-title')}</h3>
                        </div>
                        <WaitlistButton wrapperClassName="!min-w-[240px] !h-14 text-base relative z-10">
                            {tNav('login')}
                        </WaitlistButton>
                        <p className="text-sm text-muted-foreground relative z-10">
                            {t('cta-description')}
                        </p>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default HowItWorks