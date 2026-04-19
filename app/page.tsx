import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { Stats } from '@/components/stats'
import { Solutions } from '@/components/solutions'
import { Services } from '@/components/services'
import { Projects } from '@/components/projects'
import { Testimonials } from '@/components/testimonials'
import { CaseStudies } from '@/components/case-studies'
import { Team } from '@/components/team'
import { Pricing } from '@/components/pricing'
import { Blog } from '@/components/blog'
import { FAQ } from '@/components/faq'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <Navigation />
      <Hero />
      <Stats />
      <Solutions />
      <Services />
      <Projects />
      {/* <Testimonials /> */}
      {/* <CaseStudies /> */}
      <Team />
      {/* <Pricing /> */}
      {/* <Blog /> */}
      <FAQ />
      <Footer />
    </main>
  )
}
