'use client'

import { useEffect, useState } from "react"
import Image from "next/image"
import { CheckCircle, X } from "lucide-react"

const highlights = [
    "Personalized attention in every session",
    "Focus on breathwork, alignment, and mindfulness",
    "Holistic integration of yoga philosophy with daily life",
    "Special emphasis on stress management and emotional balance",
    "Beginner-friendly and progressive teaching structure",
]

export default function InstructorSection() {
    const [certificateOpen, setCertificateOpen] = useState(false)

    useEffect(() => {
        if (certificateOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => { document.body.style.overflow = 'unset' }
    }, [certificateOpen])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setCertificateOpen(false)
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    return (
        <section id="instructor" className="py-12 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <p className="text-primary text-xs font-bold uppercase tracking-widest font-sans mb-3">
                        MEET YOUR GUIDE
                    </p>
                    <h2 className="text-primary text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                        About Yoga with Maha
                    </h2>
                    <p className="text-muted text-lg font-sans leading-relaxed">
                        Led by internationally certified instructor Maha, creating a safe space where well-being starts on the mat and flows into every role we play.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                    <div className="h-full flex flex-col items-center justify-between px-8">
                        <div className="relative w-full rounded-4xl overflow-hidden border-5 border-primary bg-secondary/40">
                            <Image
                                src="/about3.jpg"
                                alt="Instructor Maha"
                                width={300}
                                height={300}
                                className="w-full opacity-90 md:opacity-85 mix-blend-multiply"
                            />
                        </div>

                        <div className="flex flex-wrap md:flex-nowrap justify-center md:justify-between gap-5  w-full my-10 md:my-0 ">
                            <div className="w-full text-center border-4 border-primary rounded-tl-[40px] rounded-br-[40px] px-4 py-2">
                                <p className="text-2xl font-bold text-primary">8+</p>
                                <p className="text-sm text-muted">Years Experience</p>
                            </div>
                            <div className="w-full text-center border-4 border-primary rounded-tl-[40px] rounded-br-[40px] px-4 py-2">
                                <p className="text-2xl font-bold text-primary">1500+</p>
                                <p className="text-sm text-muted">Sessions</p>
                            </div>
                            <div className="w-full text-center border-4 border-primary rounded-tl-[40px] rounded-br-[40px] px-4 py-2">
                                <p className="text-2xl font-bold text-primary">50+</p>
                                <p className="text-sm text-muted">Batches</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <Image
                                src="/ryt200-logo.png"
                                alt="Yoga Alliance RYT 200 Registered Yoga Teacher"
                                width={88}
                                height={88}
                                className="w-20 h-20 object-contain shrink-0"
                            />
                            <p className="text-sm text-muted leading-relaxed">
                                Yoga Alliance RYT 200 — Registered Yoga Teacher
                            </p>
                        </div>
                        <p className="text-foreground leading-relaxed mb-6">
                            Mahawash Ashar aka Maha is a certified & registered yoga instructor (RYT200, Yoga Alliance int USA) and corporate wellness facilitator, dedicated to guiding individuals toward a healthier, more mindful way of living.
                        </p>
                        <p className="text-foreground leading-relaxed mb-6">
                            With a background in marketing, banking, and education, Maha has held leadership roles across industries—but it was her deep passion for wellness that led her to her true calling: yoga. Her journey from the corporate world to the yoga mat is fueled by a desire to inspire transformation through movement, breath, and self-awareness.
                        </p>
                        <p className="text-foreground leading-relaxed mb-6">
                            Through Yoga with Maha, she empowers both individuals and organizations to embrace balance, presence, and holistic well-being—one breath at a time
                        </p>
                        <ul className="space-y-3 mb-8">
                            {highlights.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-foreground">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-primary">
                                        <CheckCircle className="h-4 w-4" aria-hidden />
                                    </span>
                                    <span className="leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="flex items-center gap-6 flex-col md:flex-row">
                            <button
                                type="button"
                                onClick={() => setCertificateOpen(true)}
                                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-4 cursor-pointer w-full md:w-auto"
                            >
                                View Certificate
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {certificateOpen && (
                <div
                    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
                    onClick={() => setCertificateOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Yoga Alliance RYT 200 Certificate"
                >
                    <button
                        type="button"
                        className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-white/10 p-2 rounded-full backdrop-blur-md z-50"
                        onClick={() => setCertificateOpen(false)}
                        aria-label="Close certificate preview"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <div
                        className="relative w-full max-w-md rounded-2xl overflow-hidden bg-white p-8 shadow-2xl text-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src="/ryt200-logo.png"
                            alt="Yoga Alliance RYT 200 Registered Yoga Teacher"
                            width={280}
                            height={280}
                            className="mx-auto w-56 h-56 object-contain"
                            priority
                        />
                        <h3 className="mt-6 text-xl font-heading font-bold text-foreground">
                            Yoga Alliance RYT 200
                        </h3>
                        <p className="mt-2 text-sm text-muted leading-relaxed">
                            Registered Yoga Teacher credential held by Mahawash Ashar.
                        </p>
                    </div>
                </div>
            )}
        </section>
    )
}
