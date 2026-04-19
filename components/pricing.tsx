export function Pricing() {
  const plans = [
    {
      name: 'Starter',
      description: 'For small businesses beginning their digital transformation',
      price: '$2,999',
      period: '/month',
      features: [
        'Up to 50 users',
        'Basic cloud setup',
        'Email support',
        'Monthly health checks',
        'Standard documentation',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      description: 'For growing enterprises with complex requirements',
      price: '$7,999',
      period: '/month',
      features: [
        'Up to 500 users',
        'Advanced cloud infrastructure',
        'Priority 4-hour support',
        'Weekly optimization reviews',
        'Security assessments',
        'Custom integrations',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'Custom solutions for large-scale operations',
      price: 'Custom',
      period: 'pricing',
      features: [
        'Unlimited users',
        'Multi-cloud management',
        '24/7 dedicated support',
        'Real-time monitoring',
        'Advanced security suite',
        'Dedicated account manager',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Choose the plan that fits your organization&apos;s needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl border transition-all duration-300 p-8 flex flex-col ${
                plan.popular
                  ? 'border-primary bg-card shadow-lg shadow-primary/20 relative md:scale-105'
                  : 'border-border/50 bg-card hover:border-primary/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-foreground mb-2">
                {plan.name}
              </h3>
              <p className="text-sm text-foreground/60 mb-6">
                {plan.description}
              </p>

              {/* Pricing */}
              <div className="mb-8">
                <span className="text-4xl font-bold text-foreground">
                  {plan.price}
                </span>
                <span className="text-sm text-foreground/60 ml-2">
                  {plan.period}
                </span>
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-lg font-semibold mb-8 transition-colors ${
                  plan.popular
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'border border-primary/30 text-primary hover:bg-primary/5'
                }`}
              >
                Get Started
              </button>

              {/* Features */}
              <ul className="space-y-3 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-foreground/70"
                  >
                    <span className="text-primary font-bold text-lg leading-none mt-0.5">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ Note */}
        <div className="text-center mt-16">
          <p className="text-foreground/60">
            All plans include 30-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}
