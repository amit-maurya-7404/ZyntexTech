'use client'
import Image from 'next/image'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { useState } from 'react'
import { 
  Palette, 
  Code, 
  Search, 
  Zap, 
  Sparkles, 
  PenTool,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'

export function Services() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [selectedService, setSelectedService] = useState<number | null>(null)

  const services = [
    {
      id: 1,
      title: 'UI/UX Design',
      icon: Palette,
      description:
        'Modern, user-focused designs that enhance user experience and increase conversions across web and mobile platforms.',
      fullDescription: 'We create beautiful and intuitive user interfaces that users love. Our design process focuses on understanding your audience and delivering solutions that not only look great but drive real business results.',
      points: [
        'User Research & Wireframing',
        'High-Fidelity UI Design',
        'Conversion-Focused Layouts',
      ],
      image: '/images/zyntex_dummy_content.jpg',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-500/10',
    },
    {
      id: 2,
      title: 'Website Development',
      icon: Code,
      description:
        'Fast, responsive, and scalable websites built with modern technologies to give your business a strong online presence.',
      fullDescription: 'We build high-performance websites using cutting-edge technologies. Every website is optimized for speed, SEO, and conversions to help your business succeed online.',
      points: [
        'Custom Website Development',
        'Responsive & Mobile Friendly',
        'Performance Optimization',
      ],
      image: '/images/zyntex_dummy_content.jpg',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      id: 3,
      title: 'SEO & Content Marketing',
      icon: Search,
      description:
        'Improve your search rankings and attract organic traffic with proven SEO strategies and high-quality content.',
      fullDescription: 'Our SEO experts use proven strategies to get your website ranking higher. We create content that ranks, converts, and builds authority in your industry.',
      points: [
        'On-Page SEO Optimization',
        'Keyword & Content Strategy',
        'Blog & Content Creation',
      ],
      image: '/images/zyntex_dummy_content.jpg',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
    },
    {
      id: 4,
      title: 'Automation Systems',
      icon: Zap,
      description:
        'Automate your business workflows with WhatsApp, email, and CRM integrations to save time and increase efficiency.',
      fullDescription: 'Transform your business with intelligent automation. We set up systems that work 24/7 to handle leads, follow-ups, and customer communication automatically.',
      points: [
        'WhatsApp Automation',
        'Email Automation',
        'Lead Management Systems',
      ],
      image: '/images/zyntex_dummy_content.jpg',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      id: 5,
      title: 'Graphic & Brand Design',
      icon: Sparkles,
      description:
        'Build a strong visual identity with professional graphics, branding, and creative assets.',
      fullDescription: 'We create memorable brand identities that stand out. From logos to complete brand systems, we ensure your brand communicates your values and attracts your target audience.',
      points: [
        'Logo & Brand Kit',
        'Social Media Creatives',
        'Marketing Graphics',
      ],
      image: '/images/zyntex_dummy_content.jpg',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      id: 6,
      title: 'Content Creation',
      icon: PenTool,
      description:
        'Engaging content that builds trust, attracts audience, and strengthens your online presence.',
      fullDescription: 'We create compelling content across all platforms. Whether it\'s social media, blogs, or videos, we produce content that engages your audience and drives results.',
      points: [
        'Social Media Content',
        'Ad Creatives',
        'Visual Storytelling',
      ],
      image: '/images/zyntex_dummy_content.jpg',
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-red-500/10',
    },
  ]

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-20 md:py-32 bg-gradient-to-b from-background to-muted/5 overflow-hidden"
    >
      {/* Animated Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl opacity-30 animate-floatUp" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl opacity-30 animate-floatUp" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center space-y-4 mb-20 transform transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-block">
            <span className="px-4 py-2 rounded-full text-sm font-semibold text-primary bg-primary/10 border border-primary/20 inline-block">
              🚀 Our Expertise
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
            Services That
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-cyan-500">
              Drive Results
            </span>
          </h2>
          <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto leading-relaxed">
            Comprehensive solutions designed to help your business grow, scale, and thrive in the digital landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon
            
            return (
              <div
                key={service.id}
                onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className={`group relative h-full transform transition-all duration-500 cursor-pointer ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Card Background */}
                <div className={`h-full p-8 rounded-2xl border border-border/50 backdrop-blur-sm transition-all duration-500 ${
                  hoveredService === service.id || selectedService === service.id
                    ? 'bg-card/80 border-primary/50 shadow-2xl shadow-primary/20'
                    : 'bg-card/30 hover:bg-card/50 border-border/30'
                }`}>
                  
                  {/* Icon Container */}
                  <div className={`relative w-14 h-14 mb-6 rounded-xl flex items-center justify-center transition-all duration-500 ${
                    service.bgColor
                  } group-hover:scale-110`}>
                    <IconComponent className={`w-7 h-7 text-transparent bg-clip-text bg-gradient-to-r ${service.color}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className={`text-foreground/60 leading-relaxed mb-6 transition-all duration-500 ${
                    selectedService === service.id ? 'line-clamp-none' : 'line-clamp-2'
                  }`}>
                    {selectedService === service.id ? service.fullDescription : service.description}
                  </p>

                  {/* Features List - Expandable */}
                  <div className={`space-y-3 mb-6 transition-all duration-500 overflow-hidden ${
                    selectedService === service.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    {service.points.map((point, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 text-sm text-foreground/70 group/item"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                        <span className="group-hover/item:text-primary transition-colors">{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold text-sm hover:shadow-lg hover:shadow-primary/40 transition-all duration-300 group-hover:gap-3 hover:scale-105 cursor-pointer"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  {/* Expand Indicator */}
                  <div className={`absolute top-6 right-6 text-2xl transition-all duration-500 ${
                    selectedService === service.id ? 'rotate-180' : 'rotate-0'
                  }`}>
                    {selectedService !== service.id && '↓'}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Info Section */}
        <div className={`transform transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="relative rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 via-secondary/5 to-transparent p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <h4 className="text-2xl md:text-3xl font-bold text-primary">500+</h4>
                <p className="text-foreground/70">Happy Clients</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl md:text-3xl font-bold text-primary">1000+</h4>
                <p className="text-foreground/70">Projects Completed</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl md:text-3xl font-bold text-primary">8+</h4>
                <p className="text-foreground/70">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}