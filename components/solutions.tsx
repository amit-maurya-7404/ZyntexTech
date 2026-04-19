export function Solutions() {
  const solutions = [
    {
      title: 'Business Growth Website',
      description: 'High-converting websites designed with modern UI/UX, fast performance, and SEO optimization to turn visitors into customers.',
      icon: '🌐',
    },
    {
      title: 'Lead Generation System',
      description: 'Complete system with landing pages, SEO, and automation to capture, nurture, and convert leads automatically.',
      icon: '📈',
    },
    {
      title: 'Brand Identity & Social Presence',
      description: 'Create a strong brand with professional graphics, engaging content, and consistent design across all platforms.',
      icon: '🎨',
    },
    {
      title: 'Automation & CRM Setup',
      description: 'Automate WhatsApp, email follow-ups, and customer journeys to save time and increase conversions.',
      icon: '⚙️',
    },
    {
      title: 'SEO & Content Growth',
      description: 'Boost your online visibility with SEO strategies and high-quality content that drives organic traffic.',
      icon: '🔍',
    },
    {
      title: 'Sales Funnel & Conversion Optimization',
      description: 'Design optimized funnels, landing pages, and user flows that maximize conversions and revenue.',
      icon: '🚀',
    },
  ]

  return (
    <section id="solutions" className="py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Solutions</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            We build complete digital solutions that help your business grow, generate leads, and scale faster.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl border border-border/50 bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:shadow-primary/10"
            >
              <div className="text-5xl mb-4">{solution.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {solution.title}
              </h3>
              <p className="text-foreground/60 leading-relaxed">
                {solution.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
