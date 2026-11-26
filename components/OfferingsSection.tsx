import {
    User, Users, Briefcase, Sparkles,
    Clock, MapPin, Video, CheckCircle2, Instagram
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { CONTACT } from "@/lib/contact"

type QuickFact = {
    icon: 'clock' | 'map' | 'video'
    text: string
}

const offerings = [
    {
        id: "group",
        title: "Group Classes",
        description: "Small, intimate classes designed to ensure personalized attention while building a supportive, uplifting community. Perfect for all levels.",
        icon: Users,
        audience: "Female Only",
        facts: [
            { icon: 'clock' as const, text: '60-minute sessions' },
            { icon: 'map' as const, text: 'In-Studio (North Nazimabad) / ORA Gym & Padel (PECHS)' },
            { icon: 'clock' as const, text: 'Morning classes at ORA Gym & Padel — 3 days/week, 10:00 AM – 11:00 AM (alongside studio sessions)' },
        ] satisfies QuickFact[],
        features: [
            "Limited to 6–10 participants",
            "Batch-based structured courses available",
            "Drop-in sessions (limited availability)",
        ],
        quotationNote: null as string | null,
    },
    {
        id: "personal",
        title: "Personal Coaching",
        description: "One-on-one tailored sessions focused entirely on your unique body, fitness level, and personal wellness goals. We move at your pace to ensure deep healing and alignment.",
        icon: User,
        audience: "Female Only",
        facts: [
            { icon: 'clock' as const, text: '50–60 minutes' },
            { icon: 'map' as const, text: 'In-Studio (North Nazimabad)' },
            { icon: 'video' as const, text: 'Online (Zoom / Google Meet)' },
        ] satisfies QuickFact[],
        features: [
            "Highly customized to your health conditions",
            "Flexible scheduling options",
            "Private Practice Room environment",
        ],
        quotationNote: null as string | null,
    },
    {
        id: "corporate",
        title: "Corporate Wellness",
        description: "Bring mindfulness to the workplace. Tailored sessions designed to reduce stress, improve posture, and boost team morale in high-pressure environments.",
        icon: Briefcase,
        audience: "Mixed / Female Only",
        facts: [
            { icon: 'clock' as const, text: '60 minutes' },
            { icon: 'map' as const, text: "On-Site (At Client's Office / Venue)" },
        ] satisfies QuickFact[],
        features: [
            "For corporate teams & organizations",
            "Chair Yoga / On-Mat",
            "Stress & Anxiety Management, Focus & Productivity",
        ],
        quotationNote: "Quotation shared on request",
    },
    {
        id: "workshops",
        title: "Workshops & Retreats",
        description: "Deepen your practice with our specialized events, designed for intensive healing, learning, and lifestyle balance.",
        icon: Sparkles,
        audience: null as string | null,
        facts: [
            { icon: 'map' as const, text: 'Chosen / Outdoor Location' },
        ] satisfies QuickFact[],
        features: [
            "Weekend wellness workshops",
            "Corporate wellness retreats",
            "Special meditation intensives & seasonal programs",
        ],
        quotationNote: "Quotation shared on request",
    },
]

function FactIcon({ type }: { type: QuickFact['icon'] }) {
    if (type === 'map') return <MapPin className="w-4 h-4 text-primary shrink-0" />
    if (type === 'video') return <Video className="w-4 h-4 text-primary shrink-0" />
    return <Clock className="w-4 h-4 text-primary shrink-0" />
}

export default function OfferingsTabs() {
    return (
        <section id="offerings" className="py-12 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <p className="text-primary text-xs font-bold uppercase tracking-widest font-sans mb-3">
                        FIND YOUR FLOW
                    </p>
                    <h2 className="text-primary text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                        Our Offerings
                    </h2>
                    <p className="text-muted text-lg font-sans leading-relaxed">
                        Whether you are a complete beginner or looking for holistic fitness, we have a structured practice designed to help you reconnect with yourself.
                    </p>
                </div>

                <Tabs defaultValue="group" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-secondary/50 rounded-xl h-auto!">
                        {offerings.map((offering) => (
                            <TabsTrigger
                                key={offering.id}
                                value={offering.id}
                                className="py-3 data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm rounded-lg"
                            >
                                {offering.title}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    {offerings.map((offering) => {
                        const Icon = offering.icon
                        return (
                            <TabsContent key={offering.id} value={offering.id} className="mt-0 outline-none">
                                <Card className="border-border/50 shadow-sm overflow-hidden !py-0">
                                    <div className="md:flex">
                                        {/* Left Info Panel */}
                                        <div className="md:w-1/2 p-8 md:p-10 bg-secondary/30">
                                            <div className="flex items-center gap-4 mb-6">
                                                <div className="p-3 bg-primary/10 rounded-xl">
                                                    <Icon className="w-6 h-6 text-primary" />
                                                </div>
                                                {offering.audience && (
                                                    <Badge variant="secondary" className="bg-fuchsia-100 text-fuchsia-800 hover:bg-fuchsia-100 border-none font-semibold">
                                                        {offering.audience}
                                                    </Badge>
                                                )}
                                            </div>
                                            <h3 className="text-3xl font-serif mb-4">{offering.title}</h3>
                                            <p className="text-foreground/70 leading-relaxed mb-8">
                                                {offering.description}
                                            </p>

                                            {/* Quick Facts */}
                                            <div className="space-y-3 pt-6 border-t border-border/50">
                                                {offering.facts.map((fact) => (
                                                    <div key={fact.text} className="flex items-start gap-3 text-sm text-foreground/80">
                                                        <FactIcon type={fact.icon} />
                                                        <span>{fact.text}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Right Features Panel */}
                                        <div className="md:w-1/2 p-8 md:p-10 bg-background flex flex-col justify-center">
                                            <h4 className="font-semibold text-lg mb-6">What to expect:</h4>
                                            <ul className="space-y-4">
                                                {offering.features.map((feature) => (
                                                    <li key={feature} className="flex items-start gap-3 text-foreground/80">
                                                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                                        <span>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            {offering.quotationNote && (
                                                <p className="mt-6 text-sm font-medium text-primary italic">
                                                    {offering.quotationNote}
                                                </p>
                                            )}
                                            <a
                                                href={CONTACT.instagramUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-8 inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-3 font-semibold transition w-full sm:w-auto"
                                            >
                                                <Instagram className="w-4 h-4" />
                                                Book via Instagram DM
                                            </a>
                                        </div>
                                    </div>
                                </Card>
                            </TabsContent>
                        )
                    })}
                </Tabs>

            </div>
        </section>
    )
}
