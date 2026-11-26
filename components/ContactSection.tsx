'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
    MapPin, Mail, Send, CheckCircle, ChevronDown, AlertCircle,
    Instagram, Linkedin, Youtube
} from 'lucide-react';
import { CONTACT } from '@/lib/contact';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const initialFormData = {
    name: '',
    email: '',
    phone: '',
    gender: '',
    interestedIn: '',
    medicalConcerns: '',
    hearAbout: '',
};

const ContactSection = () => {
    const [formStatus, setFormStatus] = useState<FormStatus>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [formData, setFormData] = useState(initialFormData);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('submitting');
        setErrorMessage('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error ?? 'Failed to send message');
            }

            setFormStatus('success');
            setFormData(initialFormData);
        } catch (err) {
            setFormStatus('error');
            setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
        }
    };

    return (
        <section id="contact" className="py-12 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-12">
                    <p className="text-primary text-xs font-bold uppercase tracking-widest font-sans mb-3">
                        REACH OUT
                    </p>
                    <h2 className="text-primary text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                        Get in Touch
                    </h2>
                    <p className="text-muted text-lg font-sans leading-relaxed">
                        Have questions about our classes or want to book a session? Send a message below or DM on Instagram — we&apos;ll share exact studio directions after booking confirmation.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 bg-card rounded-3xl shadow-sm p-6 md:p-8 lg:p-0 overflow-hidden border border-border">

                    <div className="lg:col-span-5 lg:p-12 flex flex-col justify-between order-2 lg:order-1">
                        <div>
                            <h3 className="text-2xl font-serif font-bold text-foreground mb-8">Send a Message</h3>

                            {formStatus === 'success' ? (
                                <div className="p-6 bg-green-50/50 dark:bg-green-900/20 text-primary rounded-xl border border-primary flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
                                    <CheckCircle className="w-12 h-12 mb-3" />
                                    <p className="font-bold text-xl">Message Sent!</p>
                                    <p className="mt-2">Thank you. We&apos;ll be in touch shortly.</p>
                                    <button
                                        onClick={() => setFormStatus('idle')}
                                        className="mt-6 text-sm font-semibold underline hover:text-green-800"
                                    >
                                        Send another
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">

                                    {formStatus === 'error' && (
                                        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                                            <p>{errorMessage}</p>
                                        </div>
                                    )}

                                    {/* Full Name — required */}
                                    <div className="relative">
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            disabled={formStatus === 'submitting'}
                                            className="peer block w-full px-4 py-3 text-foreground bg-background border border-foreground rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-transparent"
                                            placeholder="Full Name"
                                        />
                                        <label
                                            htmlFor="name"
                                            className="absolute text-muted duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-card px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2 cursor-text pointer-events-none"
                                        >
                                            Full Name *
                                        </label>
                                    </div>

                                    {/* Email — required */}
                                    <div className="relative">
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            disabled={formStatus === 'submitting'}
                                            className="peer block w-full px-4 py-3 text-foreground bg-background border border-foreground rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-transparent"
                                            placeholder="Email Address"
                                        />
                                        <label
                                            htmlFor="email"
                                            className="absolute text-muted duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-card px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2 cursor-text pointer-events-none"
                                        >
                                            Email Address *
                                        </label>
                                    </div>

                                    {/* Contact Number — optional */}
                                    <div className="relative">
                                        <input
                                            type="tel"
                                            id="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            disabled={formStatus === 'submitting'}
                                            className="peer block w-full px-4 py-3 text-foreground bg-background border border-foreground rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-transparent"
                                            placeholder="Contact Number"
                                        />
                                        <label
                                            htmlFor="phone"
                                            className="absolute text-muted duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-card px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2 cursor-text pointer-events-none"
                                        >
                                            Contact Number (optional)
                                        </label>
                                    </div>

                                    {/* Gender — optional */}
                                    <div>
                                        <div className="relative">
                                            <select
                                                id="gender"
                                                value={formData.gender}
                                                onChange={handleChange}
                                                disabled={formStatus === 'submitting'}
                                                className="block w-full px-4 py-3 text-foreground bg-background border border-foreground rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
                                            >
                                                <option value="">Gender (optional)</option>
                                                <option value="female">Female</option>
                                                <option value="male">Male</option>
                                                <option value="prefer_not">Prefer not to say</option>
                                            </select>
                                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-primary">
                                                <ChevronDown className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <p className="mt-1.5 text-xs text-muted leading-relaxed px-1">
                                            Regular group classes are Female Only; Corporate Chair Yoga is open to all.
                                        </p>
                                    </div>

                                    {/* Interested In — optional */}
                                    <div className="relative">
                                        <select
                                            id="interestedIn"
                                            value={formData.interestedIn}
                                            onChange={handleChange}
                                            disabled={formStatus === 'submitting'}
                                            className="block w-full px-4 py-3 text-foreground bg-background border border-foreground rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="">Interested In (optional)</option>
                                            <option value="group">Group Classes</option>
                                            <option value="personal">Personal 1-on-1 Coaching</option>
                                            <option value="corporate">Corporate Wellness</option>
                                            <option value="workshops">Workshops &amp; Retreats</option>
                                            <option value="general">General Inquiry</option>
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-primary">
                                            <ChevronDown className="w-5 h-5" />
                                        </div>
                                    </div>

                                    {/* Medical Concerns — optional */}
                                    <div className="relative">
                                        <textarea
                                            id="medicalConcerns"
                                            rows={3}
                                            value={formData.medicalConcerns}
                                            onChange={handleChange}
                                            disabled={formStatus === 'submitting'}
                                            className="peer block w-full px-4 py-3 text-foreground bg-background border border-foreground rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none placeholder-transparent"
                                            placeholder="Medical Concerns or Injuries"
                                        ></textarea>
                                        <label
                                            htmlFor="medicalConcerns"
                                            className="absolute text-muted duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-card px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-4 peer-placeholder-shown:top-0 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2 cursor-text pointer-events-none"
                                        >
                                            Medical Concerns or Injuries (optional)
                                        </label>
                                    </div>

                                    {/* How did you hear — optional */}
                                    <div className="relative">
                                        <select
                                            id="hearAbout"
                                            value={formData.hearAbout}
                                            onChange={handleChange}
                                            disabled={formStatus === 'submitting'}
                                            className="block w-full px-4 py-3 text-foreground bg-background border border-foreground rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="">How did you hear about Yoga with Maha?</option>
                                            <option value="instagram">Instagram</option>
                                            <option value="friend">Word of Mouth / Friend</option>
                                            <option value="linkedin">LinkedIn</option>
                                            <option value="google">Google Search</option>
                                            <option value="event">Event / Workshop</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-primary">
                                            <ChevronDown className="w-5 h-5" />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={formStatus === 'submitting'}
                                        className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-xl shadow-md hover:bg-primary/90 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {formStatus === 'submitting' ? (
                                            <span>Sending...</span>
                                        ) : (
                                            <>
                                                <span>Send Message</span>
                                                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>

                        <div className="mt-12 pt-8 border-t border-border space-y-4">
                            <div className="flex items-center gap-4 text-muted">
                                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-medium">{CONTACT.locationShort}</p>
                                    <p className="text-xs text-muted mt-0.5">Exact studio directions shared after booking confirmation.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-muted">
                                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <a href={`mailto:${CONTACT.email}`} className="font-medium hover:text-primary transition">{CONTACT.email}</a>
                            </div>
                            <div className="flex items-center gap-3 pt-2">
                                <a
                                    href={CONTACT.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition"
                                >
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a
                                    href={CONTACT.linkedinUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition"
                                >
                                    <Linkedin className="w-5 h-5" />
                                </a>
                                <a
                                    // TODO: Confirm Maha's YouTube channel URL
                                    href={CONTACT.youtubeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="YouTube"
                                    className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition"
                                >
                                    <Youtube className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 relative h-[500px] lg:h-auto order-1 lg:order-2 bg-secondary/30 min-h-[420px]">
                        <iframe
                            src="https://maps.google.com/maps?q=Block+F,+North+Nazimabad,+Karachi,+Pakistan&hl=en&z=15&output=embed"
                            title="Yoga with Maha studio location — North Nazimabad, Karachi"
                            className="absolute inset-0 w-full h-full border-0 grayscale-[0.2] contrast-[0.9]"
                            allowFullScreen={false}
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>

                        <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 bg-card/95 backdrop-blur-md p-4 rounded-xl shadow-lg z-10 border border-border">
                            <div className="flex items-start gap-3">
                                <div className="relative w-16 h-16 shrink-0">
                                    <Image
                                        src="/logo.jpeg"
                                        alt="Yoga with Maha studio"
                                        fill
                                        className="object-cover rounded-lg"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-serif font-bold text-foreground">YOGA WITH MAHA</h3>
                                    <p className="text-xs text-muted mt-1 leading-relaxed">
                                        Block F, North Nazimabad — exact directions shared after booking.
                                    </p>
                                    <a
                                        href="https://www.google.com/maps/dir/?api=1&destination=Block+F,+North+Nazimabad,+Karachi,+Pakistan"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs text-primary font-semibold mt-1 hover:underline block"
                                    >
                                        View Area on Map
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactSection;
