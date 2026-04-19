export function CaseStudies() {
  const cases = [
    {
      title: 'Cloud Migration for Global Fintech',
      industry: 'Financial Services',
      result: '40% cost reduction, 99.99% uptime achieved',
      description: 'Migrated legacy banking infrastructure to multi-cloud environment, enabling real-time transaction processing.',
      metrics: [
        { label: 'Deployment Time', value: '6 weeks' },
        { label: 'Cost Savings', value: '40%' },
      ],
    },
    {
      title: 'Cybersecurity Overhaul for Healthcare',
      industry: 'Healthcare',
      result: 'HIPAA compliance, zero breaches in 2 years',
      description: 'Implemented comprehensive security framework protecting patient data across distributed hospital networks.',
      metrics: [
        { label: 'Threat Detection', value: '99.8%' },
        { label: 'Compliance Rate', value: '100%' },
      ],
    },
    {
      title: 'AI-Powered Analytics for Retail',
      industry: 'Retail & E-commerce',
      result: '25% increase in conversion, predictive insights',
      description: 'Built ML-powered analytics platform processing millions of customer interactions for real-time personalization.',
      metrics: [
        { label: 'Data Processing', value: '1M+ events/sec' },
        { label: 'Accuracy', value: '95%' },
      ],
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Case Studies
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Real results from real clients across diverse industries
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <div
              key={index}
              className="p-8 rounded-xl border border-border/50 bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="text-sm font-semibold text-primary mb-2">
                {caseStudy.industry}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">
                {caseStudy.title}
              </h3>
              <p className="text-foreground/60 mb-6 leading-relaxed">
                {caseStudy.description}
              </p>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6 pt-6 border-t border-border/50">
                {caseStudy.metrics.map((metric, idx) => (
                  <div key={idx}>
                    <div className="text-sm text-foreground/50 mb-1">
                      {metric.label}
                    </div>
                    <div className="text-lg font-bold text-primary">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Result */}
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm font-medium text-foreground">
                  {caseStudy.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
