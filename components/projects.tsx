'use client';
import Image from 'next/image'
import { useState } from 'react';
import { ExternalLink, Code2, Award, TrendingUp } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export function Projects() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'Web Design', 'UI/UX', 'Branding', 'SEO', 'Automation']

  const projectsData = [
    {
      id: 1,
      title: 'Travel Agency Website',
      category: 'Web Design',
      image: '/images/projects/travel-website.png',
      client: 'Chalte Hai Yaar',
      year: '2025',
      challenge: 'No online presence and manual booking process',
      solution: 'Designed and developed a modern website with booking system and WhatsApp integration',
      results: ['3x more inquiries', 'Online bookings started', 'Improved brand trust'],
      technologies: ['Next.js', 'Tailwind', 'WhatsApp API'],
      liveUrl: 'https://example.com/travel',
    },
    {
      id: 2,
      title: 'Fitness Brand UI Redesign',
      category: 'UI/UX',
      image: '/images/thetaxsearch_ss.png',
      client: 'Fitness Coach',
      year: '2025',
      challenge: 'Low conversion due to poor user experience',
      solution: 'Redesigned landing page with modern UI and better user flow',
      results: ['40% higher conversions', 'Better engagement', 'Modern brand look'],
      technologies: ['Figma', 'UI/UX', 'Prototyping'],
      liveUrl: 'https://example.com/fitness',
    },
    {
      id: 3,
      title: 'Instagram Brand Kit',
      category: 'Branding',
      image: '/images/projects/branding.png',
      client: 'Startup Brand',
      year: '2024',
      challenge: 'No consistent brand identity',
      solution: 'Created logo, color palette, and social media design system',
      results: ['Professional look', 'Better engagement', 'Stronger brand recall'],
      technologies: ['Photoshop', 'Illustrator', 'Canva'],
      liveUrl: 'https://example.com/branding',
    },
    {
      id: 4,
      title: 'SEO Growth Project',
      category: 'SEO',
      image: '/images/projects/seo.png',
      client: 'Local Business',
      year: '2024',
      challenge: 'No visibility on Google',
      solution: 'Optimized website SEO and created content strategy',
      results: ['Top rankings on keywords', '2x organic traffic', 'More leads'],
      technologies: ['SEO Tools', 'Content Strategy'],
      liveUrl: 'https://example.com/seo',
    },
    {
      id: 5,
      title: 'WhatsApp Automation System',
      category: 'Automation',
      image: '/images/projects/automation.png',
      client: 'Service Business',
      year: '2025',
      challenge: 'Manual lead handling and slow response time',
      solution: 'Built automated WhatsApp response and lead capture system',
      results: ['Instant replies', 'Higher conversion rate', 'Time saved'],
      technologies: ['Automation Tools', 'API Integration'],
      liveUrl: 'https://example.com/automation',
    },
    {
      id: 6,
      title: 'Landing Page Funnel',
      category: 'Web Design',
      image: '/images/projects/funnel.png',
      client: 'Digital Product Seller',
      year: '2025',
      challenge: 'Low sales from ads traffic',
      solution: 'Designed high-converting landing page with funnel flow',
      results: ['2x sales increase', 'Better ROI', 'Improved conversions'],
      technologies: ['Next.js', 'UI/UX', 'Funnels'],
      liveUrl: 'https://example.com/funnel',
    },
  ]

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  const handleProjectClick = (liveUrl: string) => {
    window.open(liveUrl, '_blank')
  }

  return (
    <section id="projects" ref={ref} className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/5 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30 animate-floatUp" />
        <div className="absolute -bottom-40 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-30 animate-floatUp" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className={`mb-16 text-center transform transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full hover:border-primary/60 transition-colors">
            <span className="text-sm font-semibold text-primary">🎯 Our Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
            Projects That 
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Made an Impact
            </span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Explore our portfolio of successful projects delivered to clients across different industries
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === category
                ? 'bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/30'
                : 'bg-card/50 border border-border text-foreground hover:border-primary/50 hover:bg-card/70'
                }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => handleProjectClick(project.liveUrl)}
              className={`group h-full bg-card/30 backdrop-blur-sm border border-border rounded-2xl overflow-hidden hover:border-primary/60 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-3 transform cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 50}ms` : '0ms',
              }}
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-primary/40 transition-all duration-500" />

                {/* Top Right Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-4 py-1.5 text-xs font-semibold bg-primary text-primary-foreground rounded-full shadow-lg">
                    {project.category}
                  </span>
                </div>

                {/* Year */}
                <div className="absolute top-4 left-4">
                  <span className="text-white text-sm font-bold bg-black/50 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                    {project.year}
                  </span>
                </div>

                {/* View Link Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                    <ExternalLink className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-foreground/60 mb-4">
                  {project.client}
                </p>

                {/* Results Highlights */}
                <div className="mb-6 space-y-2">
                  {project.results.slice(0, 2).map((result, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-foreground/70">
                      <TrendingUp className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{result}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 text-xs font-medium bg-primary/10 border border-primary/30 rounded-full text-foreground/70 group-hover:bg-primary/20 group-hover:border-primary/50 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                  <span>View Live Project</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className={`transform transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/5 via-secondary/5 to-transparent p-8 md:p-12 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Have a project in mind?
              </h3>
              <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
                Let&apos;s collaborate and create something amazing for your business
              </p>
              <button 
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                Start Your Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
