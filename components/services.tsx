'use client'
import Image from 'next/image'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function Services() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })

  const services = [
    {
      title: 'UI/UX Design',
      description:
        'Modern, user-focused designs that enhance user experience and increase conversions across web and mobile platforms.',
      points: [
        'User Research & Wireframing',
        'High-Fidelity UI Design',
        'Conversion-Focused Layouts',
      ],
      image: '/images/zyntex_dummy_content.jpg',
    },
    {
      title: 'Website Development',
      description:
        'Fast, responsive, and scalable websites built with modern technologies to give your business a strong online presence.',
      points: [
        'Custom Website Development',
        'Responsive & Mobile Friendly',
        'Performance Optimization',
      ],
      image: '/images/zyntex_dummy_content.jpg',
    },
    {
      title: 'SEO & Content Marketing',
      description:
        'Improve your search rankings and attract organic traffic with proven SEO strategies and high-quality content.',
      points: [
        'On-Page SEO Optimization',
        'Keyword & Content Strategy',
        'Blog & Content Creation',
      ],
      image: '/images/zyntex_dummy_content.jpg',

    },
    {
      title: 'Automation Systems',
      description:
        'Automate your business workflows with WhatsApp, email, and CRM integrations to save time and increase efficiency.',
      points: [
        'WhatsApp Automation',
        'Email Automation',
        'Lead Management Systems',
      ],
      image: '/images/zyntex_dummy_content.jpg',
    },
    {
      title: 'Graphic & Brand Design',
      description:
        'Build a strong visual identity with professional graphics, branding, and creative assets.',
      points: [
        'Logo & Brand Kit',
        'Social Media Creatives',
        'Marketing Graphics',
      ],
      image: '/images/zyntex_dummy_content.jpg',
    },
    {
      title: 'Content Creation',
      description:
        'Engaging content that builds trust, attracts audience, and strengthens your online presence.',
      points: [
        'Social Media Content',
        'Ad Creatives',
        'Visual Storytelling',
      ],
      image: '/images/zyntex_dummy_content.jpg',
    },
  ]

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-20 md:py-32 bg-gradient-to-b from-background to-muted/5 overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center space-y-4 mb-16 transform transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <span className="px-3 py-1 rounded-full text-sm font-medium text-primary bg-primary/10 border border-primary/20 inline-block mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            What We{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Deliver
            </span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Everything you need to build, grow, and automate your digital presence.
          </p>
        </div>

        {/* Services */}
        <div className="space-y-16">
          {services.map((service, index) => {
            const isReverse = index % 2 !== 0

            return (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center transform transition-all duration-700 ${isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
                  }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Content */}
                <div
                  className={`space-y-6 ${isReverse ? 'md:order-2' : ''
                    }`}
                >
                  <h3 className="text-3xl font-bold text-foreground">
                    {service.title}
                  </h3>

                  <p className="text-lg text-foreground/60 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-3">
                    {service.points.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-foreground/70 group hover:translate-x-2 transition-transform"
                      >
                        <span className="text-primary font-bold group-hover:scale-125 transition-transform">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button className="mt-4 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                    Get Started →
                  </button>
                </div>

                {/* Visual Box */}
                <div
                  className={`relative h-80 rounded-xl overflow-hidden border border-primary/30 hover:border-primary/60 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 group cursor-pointer ${isReverse ? 'md:order-1' : ''
                    }`}
                >
                  {service.image && (
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}