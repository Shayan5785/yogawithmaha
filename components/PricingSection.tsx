import Link from 'next/link'
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Crown,
  Sparkles,
  Ticket,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { getWhatsAppBookingUrl } from '@/lib/contact'

const plans: {
  label: string
  title: string
  price: string
  period: string
  perClass?: string
  icon: LucideIcon
  features: string[]
  highlighted?: boolean
}[] = [
    {
      label: 'Flexibility',
      title: 'Drop-in',
      price: '2,000',
      period: 'per class',
      icon: Ticket,
      features: ['Access to any session anytime', 'No commitment required'],
    },
    {
      label: 'Most Popular',
      title: '8 Classes',
      price: '9,000',
      period: 'per month',
      perClass: '2,000 PKR per class',
      icon: CalendarDays,
      features: ['Unlimited Classes', 'Unlimited Pass', 'Workshop Discount'],
      highlighted: true,
    },
    {
      label: 'Best Value',
      title: '12 Classes',
      price: '12,000',
      period: 'per month',
      perClass: '1,000 PKR per class',
      icon: Crown,
      features: ['Unlimited Classes', '1 Guest Pass', 'Workshop Discount'],
    },
  ]

const highlights = [
  { icon: Clock, text: '35–40 Min Sessions' },
  { icon: Users, text: 'Small Group Classes' },
  { icon: Sparkles, text: 'Female Only Studio' },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-12 sm:py-20 bg-secondary overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[28rem] h-[28rem] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-primary text-xs font-bold uppercase tracking-widest font-sans mb-3">
            Invest in Yourself
          </p>
          <h2 className="text-primary text-3xl md:text-4xl font-heading font-bold mb-4">
            Pricing
          </h2>
          <p className="text-muted text-lg font-sans leading-relaxed">
            Choose the plan that fits your rhythm — drop in anytime or commit to a batch and grow with our community.
          </p>
        </div>

        {/* Quick Highlights */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-12">
          {highlights.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="inline-flex items-center gap-2.5 rounded-full bg-background/70 border border-border/60 px-4 py-2 text-sm text-foreground/80 shadow-sm"
            >
              <Icon className="w-4 h-4 text-primary shrink-0" />
              <span className="font-medium">{text}</span>
            </div>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <Card
                key={plan.title}
                className={cn(
                  'relative flex flex-col rounded-2xl border p-0 overflow-hidden transition-all duration-300',
                  plan.highlighted
                    ? 'border-primary bg-background shadow-lg shadow-primary/10 md:-translate-y-2 ring-1 ring-primary/20'
                    : 'border-border/60 bg-background/80 hover:border-primary/30 hover:shadow-md'
                )}
              >
                {plan.highlighted && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-primary" />
                )}

                <div className="flex flex-col flex-1 p-8">
                  {/* Plan Header */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <Badge
                      variant={plan.highlighted ? 'default' : 'secondary'}
                      className={cn(
                        'uppercase tracking-wider text-[10px] font-bold px-3 py-1',
                        !plan.highlighted && 'bg-secondary text-primary border-none'
                      )}
                    >
                      {plan.label}
                    </Badge>
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-foreground mb-1">
                    {plan.title}
                  </h3>

                  {/* Price */}
                  <div className="mb-1">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-bold text-foreground tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-sm font-semibold text-muted">PKR</span>
                    </div>
                    <p className="text-sm text-muted mt-1">{plan.period}</p>
                    {plan.perClass && (
                      <p className="text-xs text-primary font-medium mt-2">{plan.perClass}</p>
                    )}
                  </div>

                  <div className="h-px bg-border/60 my-6" />

                  {/* Features */}
                  <ul className="space-y-3.5 flex-1 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-foreground/80">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    className={cn(
                      'w-full rounded-full py-6 text-base font-semibold',
                      plan.highlighted
                        ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm'
                        : 'border-2 border-primary bg-transparent text-primary hover:bg-primary/10'
                    )}
                    variant={plan.highlighted ? 'default' : 'secondary'}
                  >
                    <a
                      href={getWhatsAppBookingUrl(plan.title, plan.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book on WhatsApp
                    </a>
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Footer Note */}
        <p className="text-center text-sm text-muted mt-10 max-w-2xl mx-auto leading-relaxed">
          All group classes are female-only. New to yoga? Start with our beginner-friendly batches — reach out and we&apos;ll help you find the right fit.
        </p>
      </div>
    </section>
  )
}
