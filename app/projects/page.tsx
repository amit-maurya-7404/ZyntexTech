'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import { ExternalLink, Code2, Target, TrendingUp } from 'lucide-react'

const projectsData = [
  {
    id: 1,
    title: 'Travel Agency Website',
    category: 'Web Design',
    image: '/images/projects/travel-website.png',
    client: 'Chalte Hai Yaar',
    year: '2025',
    challenge: 'No online presence and manual booking process leading to missed opportunities and customer frustration',
    solution: 'Designed and developed a modern, intuitive website with integrated booking system and WhatsApp integration for seamless customer communication',
    results: ['3x more inquiries', 'Online bookings started', 'Improved brand trust', '50% faster booking process'],
    technologies: ['Next.js', 'Tailwind CSS', 'WhatsApp API', 'PostgreSQL'],
    liveUrl: 'https://example.com/travel',
    details: {
      duration: '3 months',
      team: 'Design + Development',
      challenge_details: 'The client needed a professional online presence to compete with larger travel agencies. Manual booking processes were inefficient.',
      implementation: 'Built a responsive website with real-time booking, automated confirmations, and WhatsApp integration for instant customer support.',
    }
  },
  {
    id: 2,
    title: 'Fitness Brand UI Redesign',
    category: 'UI/UX',
    image: '/images/thetaxsearch_ss.png',
    client: 'Fitness Coach',
    year: '2025',
    challenge: 'Low conversion rates due to poor user experience and outdated interface design',
    solution: 'Redesigned landing page with modern UI principles, improved user flow, and persuasive copywriting',
    results: ['40% higher conversions', 'Better engagement metrics', 'Modern brand look', '3x more signups'],
    technologies: ['Figma', 'UI/UX Design', 'Prototyping', 'User Testing'],
    liveUrl: 'https://example.com/fitness',
    details: {
      duration: '6 weeks',
      team: 'Design Team',
      challenge_details: 'The old design confused users and had high bounce rates. We needed to improve the user journey.',
      implementation: 'Conducted user research, created wireframes, designed high-fidelity mockups, and tested with real users.',
    }
  },
  {
    id: 3,
    title: 'Instagram Brand Kit',
    category: 'Branding',
    image: '/images/projects/branding.png',
    client: 'Startup Brand',
    year: '2024',
    challenge: 'No consistent brand identity across social media platforms',
    solution: 'Created comprehensive logo, color palette, and social media design system for brand consistency',
    results: ['Professional brand look', 'Better audience engagement', 'Stronger brand recall', 'Cohesive brand identity'],
    technologies: ['Adobe Illustrator', 'Adobe Photoshop', 'Canva', 'Brand Strategy'],
    liveUrl: 'https://example.com/branding',
    details: {
      duration: '4 weeks',
      team: 'Branding + Design',
      challenge_details: 'Startup had inconsistent messaging and visual identity across platforms, diluting brand message.',
      implementation: 'Developed brand guidelines, created logo variations, color palette, and design templates.',
    }
  },
  {
    id: 4,
    title: 'SEO Growth Project',
    category: 'SEO',
    image: '/images/projects/seo.png',
    client: 'Local Business',
    year: '2024',
    challenge: 'Zero visibility on Google search results for relevant keywords',
    solution: 'Optimized on-page SEO, created content strategy, and built quality backlinks',
    results: ['Top rankings on keywords', '2x organic traffic increase', 'More qualified leads', 'Improved SERP positions'],
    technologies: ['SEO Tools', 'Content Strategy', 'Technical SEO', 'Analytics'],
    liveUrl: 'https://example.com/seo',
    details: {
      duration: '6 months',
      team: 'SEO + Content',
      challenge_details: 'Business was invisible online, losing customers to competitors with better SEO.',
      implementation: 'Keyword research, on-page optimization, content creation, backlink building, and continuous monitoring.',
    }
  },
  {
    id: 5,
    title: 'WhatsApp Automation System',
    category: 'Automation',
    image: '/images/projects/automation.png',
    client: 'Service Business',
    year: '2025',
    challenge: 'Manual lead handling causing slow response times and lost opportunities',
    solution: 'Built intelligent WhatsApp automation system with AI-powered responses and lead management',
    results: ['Instant automated replies', 'Higher conversion rate', 'Significant time saved', '24/7 customer support'],
    technologies: ['Automation Tools', 'WhatsApp API', 'AI/ML', 'CRM Integration'],
    liveUrl: 'https://example.com/automation',
    details: {
      duration: '2 months',
      team: 'Development + Integration',
      challenge_details: 'Team was overwhelmed with manual lead responses, missing potential customers.',
      implementation: 'Integrated WhatsApp Business API with CRM, created automated workflows, and AI-powered responses.',
    }
  },
  {
    id: 6,
    title: 'Landing Page Funnel',
    category: 'Web Design',
    image: '/images/projects/funnel.png',
    client: 'Digital Product Seller',
    year: '2025',
    challenge: 'Low sales conversion despite high ad traffic and spend',
    solution: 'Designed high-converting landing page with optimized funnel flow and persuasive elements',
    results: ['2x sales increase', 'Better ROI on ads', 'Improved conversion rate', '30% higher AOV'],
    technologies: ['Next.js', 'UI/UX Design', 'Conversion Optimization', 'A/B Testing'],
    liveUrl: 'https://example.com/funnel',
    details: {
      duration: '8 weeks',
      team: 'Design + Development',
      challenge_details: 'Ad campaigns were driving traffic but conversions were low, wasting ad budget.',
      implementation: 'Redesigned funnel, optimized copy, added social proof, and A/B tested multiple variants.',
    }
  },
]

export default function ProjectsPage() {
  return (
    <main className="w-full overflow-x-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/5 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30 animate-floatUp" />
          <div className="absolute -bottom-40 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-30 animate-floatUp" style={{ animationDelay: '0.5s' }} />
        </div>

        <div className="mx-auto max-w-7xl relative z-10">
          <div className="text-center space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
              <span className="text-sm font-semibold text-primary">🎯 Our Portfolio</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
              Projects That
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Made a Difference
              </span>
            </h1>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              Explore detailed case studies of our successful projects across different industries and technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8">
            {projectsData.map((project, index) => (
              <div
                key={project.id}
                className="group relative rounded-2xl border border-border overflow-hidden hover:border-primary/60 transition-all duration-500 bg-card/30 hover:bg-card/50 hover:shadow-2xl hover:shadow-primary/20"
              >
                <div className="grid md:grid-cols-5 gap-0 h-full">
                  {/* Image */}
                  <div className="relative h-80 md:h-auto md:col-span-2 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent group-hover:from-primary/30 transition-all duration-500" />
                  </div>

                  {/* Content */}
                  <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-between">
                    {/* Top */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                          {project.category}
                        </span>
                        <span className="text-sm text-foreground/50">{project.year}</span>
                      </div>

                      <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-foreground/70 mb-6 font-medium">
                        Client: {project.client}
                      </p>

                      <p className="text-foreground/60 mb-6 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>

                    {/* Results */}
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
                        {project.results.slice(0, 3).map((result, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <TrendingUp className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-foreground/70">{result}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.technologies.slice(0, 4).map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 text-xs font-medium bg-primary/10 border border-primary/30 rounded-full text-foreground/70"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-6 pt-6 border-t border-border">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all group/link"
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/5 via-secondary/5 to-transparent p-12 md:p-16 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Start Your Project?
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                Let's create something amazing together. Get in touch with our team today.
              </p>
              <button 
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                Get Started Today
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
