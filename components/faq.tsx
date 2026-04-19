'use client';

import { useState } from 'react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What industries do you serve?',
      answer: 'We serve a diverse range of industries including financial services, healthcare, retail, manufacturing, and government sectors. Our solutions are customizable to meet specific industry requirements and compliance standards.',
    },
    {
      question: 'How long does a typical cloud migration take?',
      answer: 'Migration timelines vary based on complexity and infrastructure size. Small to medium migrations typically take 2-4 months, while larger enterprise migrations can take 6-12 months. We provide detailed project timelines during the assessment phase.',
    },
    {
      question: 'What support is included after implementation?',
      answer: 'All plans include ongoing support with SLAs ranging from 1-4 hours depending on your plan tier. We provide 24/7 monitoring, regular optimization, security updates, and a dedicated account manager for enterprise clients.',
    },
    {
      question: 'Do you offer custom solutions?',
      answer: 'Yes, absolutely. We understand that every organization has unique needs. Our team works with you to design custom solutions that fit your specific requirements, budget, and timeline.',
    },
    {
      question: 'What certifications does your team have?',
      answer: 'Our team includes AWS, Azure, Google Cloud, and Kubernetes certified professionals. We also maintain security certifications including CISSP, CEH, and compliance expertise in ISO 27001, HIPAA, and SOC 2.',
    },
    {
      question: 'How do you ensure data security during migration?',
      answer: 'We employ end-to-end encryption, conduct thorough security audits, implement zero-trust architecture, and maintain full compliance with industry standards. We also provide detailed security documentation and third-party security validation.',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-foreground/60">
            Find answers to common questions about our services
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border/50 rounded-lg overflow-hidden transition-all duration-300 hover:border-primary/50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between bg-card hover:bg-muted/50 transition-colors"
              >
                <span className="text-lg font-semibold text-foreground text-left">
                  {faq.question}
                </span>
                <span
                  className={`text-primary transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 bg-muted/30 border-t border-border/50 animate-in fade-in duration-300">
                  <p className="text-foreground/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 p-8 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-3">
            Didn&apos;t find your answer?
          </h3>
          <p className="text-foreground/60 mb-6">
            Our team is here to help. Contact us for personalized assistance.
          </p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
