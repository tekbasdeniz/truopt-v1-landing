"use client"

import { Container } from "@/components/ui/container"
import { Plus, Minus } from "lucide-react"
import { m, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { useState } from "react"

const FAQ = () => {
    const locale = useLocale()
    const t = useTranslations('faq')
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    const faqs = [
        { question: t('q1'), answer: t('a1') },
        { question: t('q2'), answer: t('a2') },
        { question: t('q3'), answer: t('a3') },
        { question: t('q4'), answer: t('a4') },
        { question: t('q5'), answer: t('a5') },
        { question: t('q6'), answer: t('a6') },
        { question: t('q7'), answer: t('a7') },
        { question: t('q8'), answer: t('a8') },
        { question: t('q9'), answer: t('a9') },
    ]

    return (
        <section id="faq" className="py-20 md:py-32">
            <Container>
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight">{t('title')}</h2>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            className="border border-border/50 rounded-lg bg-card/30 backdrop-blur-sm overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="flex items-center justify-between w-full p-6 text-left hover:bg-white/5 transition-colors"
                            >
                                <span className="font-medium pr-4">{faq.question}</span>
                                {openIndex === i ? (
                                    <Minus className="w-5 h-5 text-primary shrink-0" />
                                ) : (
                                    <Plus className="w-5 h-5 text-muted-foreground shrink-0" />
                                )}
                            </button>
                            <AnimatePresence>
                                {openIndex === i && (
                                    <m.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-muted-foreground border-t border-border/50 pt-4 text-sm md:text-base leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </m.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
                <p className="mt-6 text-center text-sm md:text-base">
                    <Link href="/blog/google-ads-ai-audit-tools-comparison-agencies-2026" prefetch={false} hrefLang="en" className="text-accent font-semibold underline underline-offset-4">
                        {locale === "tr"
                            ? "Ajanslar için Google Ads denetim araçlarını karşılaştırın (İngilizce)"
                            : "Compare Google Ads audit tools for agencies"}
                    </Link>
                </p>
            </Container>
        </section>
    )
}

export default FAQ
