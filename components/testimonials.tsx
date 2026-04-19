'use client'

import { useEffect, useState } from 'react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

const testimonials = [
  {
    id: 1,
    quote: "TechCore transformed our entire infrastructure. Their expertise in cloud migration saved us millions while improving our system reliability.",
    author: "Sarah Johnson",
    role: "CTO, Fortune 500 Tech Company",
    company: "GlobalTech Inc",
    avatar: "SJ",
  },
  {
    id: 2,
    quote: "The cybersecurity solutions implemented by TechCore have been instrumental in protecting our sensitive data. Their team is outstanding.",
    author: "Michael Chen",
    role: "VP of Operations, Financial Services",
    company: "FinanceHub Corp",
    avatar: "MC",
  },
  {
    id: 3,
    quote: "Working with TechCore's DevOps team has accelerated our deployment cycles by 300%. Truly exceptional service and support.",
    author: "Emma Williams",
    role: "Engineering Manager, SaaS Startup",
    company: "CloudScale AI",
    avatar: "EW",
  },
  {
    id: 4,
    quote: "Their managed services team ensures our systems run 24/7 without interruption. Best investment we've made for IT infrastructure.",
    author: "David Kumar",
    role: "Director of IT, Manufacturing",
    company: "IndustryLeader Inc",
    avatar: "DK",
  },
]

function TestimonialCard({ testimonial, isActive }: { testimonial: typeof testimonials[0]; isActive: boolean }) {
  return (
    <div
      className={`absolute inset-0 transform transition-all duration-700 ${
        isActive ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-95 translate-x-8'
      }`}
    >
      <div className="h-full glass-effect-dark rounded-2xl p-8 md:p-12 flex flex-col justify-between">
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-lg">⭐</span>
          ))}
        </div>

        {/* Quote */}
        <blockquote className="text-lg md:text-xl text-foreground mb-8 leading-relaxed italic">
          "{testimonial.quote}"
        </blockquote>

        {/* Author Info */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-bold text-primary-foreground">{testimonial.avatar}</span>
          </div>
          <div>
            <p className="font-semibold text-foreground">{testimonial.author}</p>
            <p className="text-sm text-foreground/60">{testimonial.role}</p>
            <p className="text-xs text-primary">{testimonial.company}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Testimonials() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 })
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section ref={ref} className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-muted/5 to-background">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-block mb-4">
            <span className="px-3 py-1 rounded-full text-sm font-medium text-primary bg-primary/10 border border-primary/20">Client Success Stories</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Industry Leaders</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">See what our clients have to say about their experience with TechCore</p>
        </div>

        {/* Carousel */}
        <div className="relative h-[400px] md:h-[350px] mb-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              isActive={index === activeIndex}
            />
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex items-center justify-center gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-primary w-8'
                  : 'bg-border/50 hover:bg-border'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="text-center mt-8">
          <p className="text-sm text-foreground/60">
            <span className="font-semibold text-primary">{activeIndex + 1}</span> of <span className="font-semibold text-primary">{testimonials.length}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
