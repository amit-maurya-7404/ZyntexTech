'use client'

import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { useCounter } from '@/hooks/use-counter'

const stats = [
  { label: 'Enterprise Clients', value: 15, suffix: '+' },
  { label: 'Years Experience', value: 4, suffix: '+' },
  { label: 'Projects Delivered', value: 15, suffix: '+' },
  { label: 'Team Members', value: 4, suffix: '+' },
]

function StatCard({ label, value, suffix, isVisible }: { label: string; value: number; suffix: string; isVisible: boolean }) {
  const count = useCounter({ end: value, duration: 2500, enabled: isVisible })

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-card/50 backdrop-blur-sm p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10">
        <div className={`text-4xl md:text-5xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2 transform transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
          {count}
          <span className="text-2xl">{suffix}</span>
        </div>
        <p className="text-foreground/60 text-center text-sm md:text-base">{label}</p>
      </div>
    </div>
  )
}

export function Stats() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 })

  return (
    <section ref={ref} className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-background to-muted/5">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-block mb-4">
            <span className="px-3 py-1 rounded-full text-sm font-medium text-primary bg-primary/10 border border-primary/20">By The Numbers</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Delivering <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Excellence at Scale</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">Our proven track record of success spans across industries and continents</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`transform transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <StatCard {...stat} isVisible={isVisible} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
