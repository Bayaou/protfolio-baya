const socialLinks = [
  { 
    icon: (props) => (
      <svg {...props} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    href: "https://github.com/Bayaou/Crop-Yield-Prediction-", 
    label: "GitHub" 
  },
  { 
    icon: (props) => (
      <svg {...props} fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    href: "www.linkedin.com/in/baya-ouahabi-249634366", 
    label: "LinkedIn" 
  },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Smooth scroll to top
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright - Fairy Icon */}
          <div className="text-center md:text-left">
            <a 
              href="/" 
              onClick={scrollToTop}
              className="hover:text-primary transition text-foreground flex items-center justify-center md:justify-start cursor-pointer"
            >
              <svg 
                className="w-10 h-10 text-primary hover:scale-110 hover:rotate-12 transition-all duration-300" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                {/* Wings - Left */}
                <path d="M8 6c-2-1-4 0-5 2 0 2 2 4 4 3" fill="#f9a8d4" opacity="0.3" stroke="#f9a8d4"/>
                <path d="M16 6c2-1 4 0 5 2 0 2-2 4-4 3" fill="#f9a8d4" opacity="0.3" stroke="#f9a8d4"/>
                {/* Wings - Top */}
                <path d="M8 4c-1-1-3-1-4 0-1 1 0 3 2 3" fill="#f9a8d4" opacity="0.2" stroke="#f9a8d4"/>
                <path d="M16 4c1-1 3-1 4 0 1 1 0 3-2 3" fill="#f9a8d4" opacity="0.2" stroke="#f9a8d4"/>
                {/* Body */}
                <ellipse cx="12" cy="10" rx="1.5" ry="4" fill="#f9a8d4" opacity="0.8"/>
                {/* Head */}
                <circle cx="12" cy="5" r="2" fill="#f9a8d4" opacity="0.9"/>
                {/* Hair/Sparkles */}
                <path d="M10 3c0-1 1-2 2-2s2 1 2 2" stroke="#f9a8d4" strokeWidth="1.5"/>
                {/* Wings - Bottom */}
                <path d="M9 8c-1 1-3 2-3 4 0 2 2 3 4 2" fill="#f9a8d4" opacity="0.2" stroke="#f9a8d4"/>
                <path d="M15 8c1 1 3 2 3 4 0 2-2 3-4 2" fill="#f9a8d4" opacity="0.2" stroke="#f9a8d4"/>
                {/* Sparkle dots */}
                <circle cx="6" cy="5" r="0.8" fill="#f9a8d4" opacity="0.6"/>
                <circle cx="18" cy="5" r="0.8" fill="#f9a8d4" opacity="0.6"/>
                <circle cx="12" cy="14" r="1" fill="#f9a8d4" opacity="0.4"/>
                <circle cx="8" cy="12" r="0.5" fill="#f9a8d4" opacity="0.4"/>
                <circle cx="16" cy="12" r="0.5" fill="#f9a8d4" opacity="0.4"/>
                {/* Magic dust */}
                <path d="M4 8l1-1M20 8l-1-1M6 14l-1 1M18 14l1 1" stroke="#f9a8d4" strokeWidth="0.8" opacity="0.5"/>
              </svg>
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              © {currentYear} OUAHABI Baya. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                >
                  <IconComponent className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};