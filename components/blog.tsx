export function Blog() {
  const posts = [
    {
      title: 'The Complete Guide to Cloud Migration in 2024',
      excerpt: 'Learn the best practices, common pitfalls, and strategies for a successful cloud migration project.',
      category: 'Cloud',
      date: 'Dec 15, 2024',
      readTime: '8 min read',
    },
    {
      title: 'Zero-Trust Security: The Future of Enterprise Protection',
      excerpt: 'Explore how zero-trust architecture is revolutionizing cybersecurity and why your organization needs it.',
      category: 'Security',
      date: 'Dec 10, 2024',
      readTime: '6 min read',
    },
    {
      title: 'AI and Machine Learning: Transforming Business Operations',
      excerpt: 'Discover how AI is being implemented across industries and what opportunities it unlocks for your business.',
      category: 'AI & Innovation',
      date: 'Dec 5, 2024',
      readTime: '7 min read',
    },
    {
      title: 'DevOps Best Practices for Modern Teams',
      excerpt: 'Essential strategies and tools for implementing DevOps culture and improving deployment frequency.',
      category: 'DevOps',
      date: 'Nov 28, 2024',
      readTime: '9 min read',
    },
    {
      title: 'Disaster Recovery Planning: What You Need to Know',
      excerpt: 'Critical insights on building robust disaster recovery plans to ensure business continuity.',
      category: 'Infrastructure',
      date: 'Nov 20, 2024',
      readTime: '10 min read',
    },
    {
      title: 'Cost Optimization in Cloud: Save 40% on Your Cloud Spend',
      excerpt: 'Practical strategies and tools to optimize your cloud infrastructure and reduce unnecessary expenses.',
      category: 'Cloud',
      date: 'Nov 15, 2024',
      readTime: '7 min read',
    },
  ];

  return (
    <section id="resources" className="py-20 md:py-32 bg-muted/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Resources & Insights
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Stay informed with the latest in enterprise IT trends and best practices
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={index}
              className="rounded-xl border border-border/50 bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 overflow-hidden flex flex-col group cursor-pointer"
            >
              {/* Featured Image */}
              <div className="h-48 bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors" />

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Meta */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-foreground/50">{post.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-foreground/60 text-sm leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <span className="text-xs text-foreground/50">{post.date}</span>
                  <span className="text-primary font-semibold text-sm group-hover:translate-x-1 transition-transform">
                    Read →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 border border-primary/30 text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors">
            View All Resources
          </button>
        </div>
      </div>
    </section>
  );
}
