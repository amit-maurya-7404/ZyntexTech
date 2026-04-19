'use client';
import Image from 'next/image'
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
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
    },
  ]

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <section id="projects" ref={ref} className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/5 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-40 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className={`mb-16 text-center transform transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-block mb-4 px-3 py-1 bg-primary/10 border border-primary/30 rounded-full hover:border-primary/60 transition-colors">
            <span className="text-sm font-medium text-primary">Our Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Delivered <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Excellence</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Explore our portfolio of successful projects across industries and technologies
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${activeCategory === category
                ? 'bg-primary text-primary-foreground'
                : 'bg-card border border-border text-foreground hover:border-primary'
                }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group h-full bg-card/50 backdrop-blur-sm border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{
                transitionDelay: isVisible ? `${index * 50}ms` : '0ms',
              }}
            >
              {/* Project Image with 3D Effect */}
              <div className="relative h-48 overflow-hidden group">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Top Right Category */}
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full shadow">
                    {project.category}
                  </span>
                </div>

                {/* Bottom Left Year */}
                <div className="absolute bottom-3 left-3">
                  <span className="text-white text-sm font-semibold bg-black/50 px-2 py-1 rounded">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-foreground/60 mb-4">
                  {project.client}
                </p>

                {/* Challenge */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-primary uppercase mb-1">
                    Challenge
                  </p>
                  <p className="text-sm text-foreground/70">
                    {project.challenge}
                  </p>
                </div>

                {/* Results */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-primary uppercase mb-2">
                    Results
                  </p>
                  <div className="space-y-1">
                    {project.results.map((result, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-foreground/70">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {result}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-foreground/50 uppercase mb-2">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs bg-primary/10 border border-primary/20 rounded text-foreground/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Button with Animation */}
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-lg text-primary font-medium hover:from-primary hover:to-secondary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 group/btn">
                  View Case Study
                  <ChevronRight size={16} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className={`mt-16 text-center transform transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-block p-8 bg-card/50 backdrop-blur-sm border border-primary/30 rounded-xl max-w-2xl hover:border-primary/60 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 group">
            <h3 className="text-2xl font-bold text-foreground mb-3">
              Interested in working <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">together?</span>
            </h3>
            <p className="text-foreground/70 mb-6">
              Let&apos;s discuss how we can deliver similar results for your business
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-full font-medium hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:scale-105">
              Start a Conversation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
