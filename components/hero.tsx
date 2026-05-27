'use client'

import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { LampContainer } from './ui/lamp'
// import LampDemo from './ui/lamp-demo'

export function Hero() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })

  const handleGetStarted = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleScheduleDemo = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={ref}
      className="relative min-h-auto mt-[10vh] md:mt-[15vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-background"
    >

      {/* Video Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-background z-10" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30 animate-floatUp" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-30 animate-floatUp" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan/10 rounded-full blur-3xl opacity-20" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20">


        <div className="text-center space-y-8 relative z-20">
          {/* LIGHT EFFECT */}
          <div className="absolute -top-[4vh] md:-top-[1vh] left-1/2 -translate-x-1/2 z-10 pointer-events-none w-[10vw] md:w-full">
            <LampContainer>
              <div /> {/* empty placeholder */}
            </LampContainer>
          </div>


          {/* Badge with Animation */}
          {/* <div className={`inline-block mt-[10vh] transform transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm hover:border-primary/60 transition-all hover:shadow-lg hover:shadow-primary/20">
              <p className="text-sm font-medium text-primary animate-pulse">✨ Trusted by 500+ Enterprise Clients</p>
            </div>
          </div> */}

          {/* Main Heading with Gradient Text */}
          <div className="space-y-6 mt-[15vh]">
            <div
              className={`transform transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
            >
              <div className="flex flex-col md:flex-row md:items-end md:gap-4">

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-foreground leading-none">
                  Enterprise
                  <span className="block md:inline text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple to-cyan-500 animate-gradientShift bg-300% py-2 md:py-0 md:ml-2">
                    IT Solutions
                  </span>
                </h1>
              </div>
              <p className="text-2xl md:text-3xl font-semibold text-foreground/80 mt-4 md:mt-[2vw]">
                for the Modern Business
              </p>
            </div>

            <div className={`mx-auto max-w-3xl transform transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="text-lg md:text-xl text-foreground/60 leading-relaxed">
                Transform your business with cutting-edge cloud infrastructure, robust cybersecurity, and managed IT services designed for enterprise scale and performance.
              </p>
            </div>
          </div>

          {/* CTA Buttons with Premium Styling */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 transform transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <button
              onClick={handleGetStarted}
              className="px-8 py-4 text-white bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 transform hover:scale-105 hover:translate-y-[-2px] cursor-pointer"
            >
              Get Started Today
            </button>
            <button
              onClick={handleScheduleDemo}
              className="px-8 py-4 border border-primary text-primary rounded-lg font-semibold bg-transparent hover:bg-primary/10 hover:border-primary/60 transition-all duration-300 backdrop-blur-sm cursor-pointer"
            >
              Schedule Demo
            </button>
          </div>

          {/* Trust Badges with Animation */}
          <div className={`pt-12 border-t border-border/30 transform transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-sm text-foreground/40 mb-6">Trusted by industry leaders worldwide</p>
            <div className="flex items-center justify-center gap-6 text-foreground/30 text-sm flex-wrap">
              <span className="px-4 py-2 rounded-full border border-border/20 hover:border-border/40 transition-colors">Fortune 500</span>
              <span className="text-border/20">•</span>
              <span className="px-4 py-2 rounded-full border border-border/20 hover:border-border/40 transition-colors">Tech Leaders</span>
              <span className="text-border/20">•</span>
              <span className="px-4 py-2 rounded-full border border-border/20 hover:border-border/40 transition-colors">Enterprise Giants</span>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 transform transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center animate-bounce">
              <div className="w-1 h-2 bg-primary rounded-full mt-2 animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
