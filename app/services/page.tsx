import { Navigation } from '@/components/navigation'
import { Services } from '@/components/services'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Our Services | Zyntex Tech',
  description: 'Explore our comprehensive services including UI/UX design, website development, SEO, automation, branding, and content creation.',
}

export default function ServicesPage() {
  return (
    <main className="w-full overflow-x-hidden">
      <Navigation />
      <section className="pt-32 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Services
              </span>
            </h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Comprehensive solutions to help your business grow, scale, and succeed in the digital world.
            </p>
          </div>
        </div>
      </section>
      <Services />
      <Footer />
    </main>
  )
}
