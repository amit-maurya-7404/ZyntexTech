import { Facebook, Instagram, Linkedin } from 'lucide-react'



export function Team() {



  const team = [
    {
      name: 'Amit Maurya',
      role: 'Founder',
      // bio: '3+ years of experience in Full Stack Development.',
      social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        linkedin: 'https://linkedin.com/',
      },
    },
    {
      name: 'Shubham Jaiswal',
      role: 'Senior Developer',
      // bio: '3+ years of experience in Full Stack Development.',
      social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        linkedin: 'https://linkedin.com/',
      },
    },
    {
      name: 'Aditya Bhoravat',
      role: 'UI/UX Designer',
      // bio: '3+ years of experience in Full Stack Development.',
      social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        linkedin: 'https://linkedin.com/',
      },
    },
  ];

  const testimonials = [
    {
      quote: 'TechCore transformed our entire IT infrastructure. Their expertise and dedication made the transition seamless.',
      author: 'David Lee',
      company: 'Global Finance Corp',
    },
    {
      quote: 'The team&apos;s proactive approach to security has given us peace of mind. Highly recommended.',
      author: 'Emma Wilson',
      company: 'Healthcare Solutions Inc',
    },
    {
      quote: 'Outstanding service quality and support. They truly understand enterprise needs.',
      author: 'Robert Martinez',
      company: 'Tech Innovations Ltd',
    },
  ];

  return (
    <section id="team" className="py-20 md:py-32 bg-muted/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Meet the Founder
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Single-owner leadership with hands-on full stack development expertise.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-3 gap-8 mb-20">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                {member.name}
              </h3>
              <p className="text-sm font-semibold text-primary mb-3">
                {member.role}
              </p>
              {/* <p className="text-sm text-foreground/60 mb-4 leading-relaxed">
                {member.bio}
              </p> */}
              <div className="flex justify-center gap-4 mt-4">
                <a
                  href={member.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/10 hover:bg-primary hover:text-white transition-all"
                >
                  <Facebook className="w-5 h-5" />
                </a>

                <a
                  href={member.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/10 hover:bg-primary hover:text-white transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>

                <a
                  href={member.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/10 hover:bg-primary hover:text-white transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
              {/* <div className="flex flex-wrap gap-2 justify-center">
                {member.expertise.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div> */}
            </div>
          ))}
        </div>

        {/* Testimonials */}
        {/* <div className="border-t border-border/50 pt-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-12">
            What Clients Say
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-xl border border-border/50 bg-card hover:border-primary/50 transition-all"
              >
                <p className="text-foreground/70 italic mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-6 border-t border-border/50">
                  <div className="w-12 h-12 rounded-full bg-primary/10" />
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-foreground/50">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
