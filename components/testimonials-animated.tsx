'use client'

import { AnimatedTestimonials } from '@/components/ui/animated-testimonials'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function Testimonials() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })

  const testimonials = [
    {
      quote: "Zyntex Tech transformed our online presence completely. The team delivered a stunning website that increased our bookings by 300%. Their professionalism and attention to detail is unmatched.",
      name: "Raj Kumar",
      designation: "Founder, Chalte Hai Yaar",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      quote: "The UI redesign work was phenomenal. Our conversion rates jumped by 40% immediately after the launch. Every pixel was thoughtfully designed. Highly recommend!",
      name: "Priya Sharma",
      designation: "CEO, FitZone Fitness",
      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      quote: "Working with Zyntex Tech on our branding was an absolute game-changer. They created a cohesive brand identity that resonates perfectly with our target audience.",
      name: "Amit Patel",
      designation: "Startup Founder",
      src: "https://images.unsplash.com/photo-1519764622345-23439dd1f7e0?w=400&h=400&fit=crop",
    },
    {
      quote: "Their SEO strategy took our website from zero visibility to ranking on the first page for all our target keywords. The results speak for themselves.",
      name: "Deepak Verma",
      designation: "Owner, Local Services",
      src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    },
    {
      quote: "The WhatsApp automation system they built has revolutionized how we handle customer inquiries. We're now responding instantly 24/7 without any manual effort.",
      name: "Neha Gupta",
      designation: "Business Manager",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      quote: "Our sales increased by 200% after they launched the high-converting landing page. They understand conversion optimization at a deep level. Outstanding work!",
      name: "Vikram Singh",
      designation: "Digital Product Entrepreneur",
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
  ]

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative py-20 md:py-32 bg-gradient-to-b from-background to-muted/5 overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30 animate-floatUp" />
        <div className="absolute -bottom-40 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-30 animate-floatUp" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center space-y-4 mb-16 transform transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="px-4 py-2 rounded-full text-sm font-semibold text-primary bg-primary/10 border border-primary/20 inline-block">
            ⭐ Client Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
            What Our Clients
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Are Saying
            </span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Real feedback from real clients who've experienced the Zyntex Tech difference.
          </p>
        </div>

        {/* Animated Testimonials */}
        <div className={`transform transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <AnimatedTestimonials 
            testimonials={testimonials} 
            autoplay={true}
          />
        </div>
      </div>
    </section>
  )
}
