import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">TechCore</h3>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Enterprise IT solutions designed to drive your business forward.
            </p>
            <div className="flex gap-4 mt-6">
              {['LinkedIn', 'Twitter', 'GitHub'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Solutions</h4>
            <ul className="space-y-2">
              {['Cloud Infrastructure', 'Cybersecurity', 'Digital Transformation', 'Managed Services'].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-foreground/60 hover:text-primary transition-colors text-sm"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              {['About Us', 'Careers', 'Blog', 'Press'].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-foreground/60 hover:text-primary transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2">
              {['Documentation', 'API Docs', 'Case Studies', 'Webinars'].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-foreground/60 hover:text-primary transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              {['Privacy Policy', 'Terms of Service', 'Security', 'Compliance'].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-foreground/60 hover:text-primary transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-foreground/50 text-sm">
            © 2026 ZyntexTech. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="text-foreground/50 text-sm">ISO 27001</span>
            <span className="text-foreground/50 text-sm">SOC 2 Type II</span>
            <span className="text-foreground/50 text-sm">HIPAA Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
