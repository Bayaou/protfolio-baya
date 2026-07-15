import { Button } from "@/components/Button";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to top
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Smooth scroll function for nav links
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  // Handle Contact Me button click
  const handleContactClick = (e) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
        isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
      } z-50`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        {/* Fairy Icon - Scrolls to top */}
        <a 
          href="/" 
          onClick={scrollToTop}
          className="hover:text-primary transition text-foreground flex items-center cursor-pointer"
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
            <path d="M8 6c-2-1-4 0-5 2 0 2 2 4 4 3" fill="#a78bfa" opacity="0.3" stroke="#a78bfa"/>
            <path d="M16 6c2-1 4 0 5 2 0 2-2 4-4 3" fill="#a78bfa" opacity="0.3" stroke="#a78bfa"/>
            {/* Wings - Top */}
            <path d="M8 4c-1-1-3-1-4 0-1 1 0 3 2 3" fill="#a78bfa" opacity="0.2" stroke="#a78bfa"/>
            <path d="M16 4c1-1 3-1 4 0 1 1 0 3-2 3" fill="#a78bfa" opacity="0.2" stroke="#a78bfa"/>
            {/* Body */}
            <ellipse cx="12" cy="10" rx="1.5" ry="4" fill="#a78bfa" opacity="0.8"/>
            {/* Head */}
            <circle cx="12" cy="5" r="2" fill="#a78bfa" opacity="0.9"/>
            {/* Hair/Sparkles */}
            <path d="M10 3c0-1 1-2 2-2s2 1 2 2" stroke="#c084fc" strokeWidth="1.5"/>
            {/* Wings - Bottom */}
            <path d="M9 8c-1 1-3 2-3 4 0 2 2 3 4 2" fill="#a78bfa" opacity="0.2" stroke="#a78bfa"/>
            <path d="M15 8c1 1 3 2 3 4 0 2-2 3-4 2" fill="#a78bfa" opacity="0.2" stroke="#a78bfa"/>
            {/* Sparkle dots */}
            <circle cx="6" cy="5" r="0.8" fill="#c084fc" opacity="0.6"/>
            <circle cx="18" cy="5" r="0.8" fill="#c084fc" opacity="0.6"/>
            <circle cx="12" cy="14" r="1" fill="#c084fc" opacity="0.4"/>
            <circle cx="8" cy="12" r="0.5" fill="#c084fc" opacity="0.4"/>
            <circle cx="16" cy="12" r="0.5" fill="#c084fc" opacity="0.4"/>
            {/* Magic dust */}
            <path d="M4 8l1-1M20 8l-1-1M6 14l-1 1M18 14l1 1" stroke="#c084fc" strokeWidth="0.8" opacity="0.5"/>
          </svg>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button size="sm" onClick={handleContactClick}>Contact Me</Button>
        </div>

        {/* Mobile Menu Button - Using SVG icons instead of Lucide */}
        <button
          className="md:hidden p-2 text-foreground cursor-pointer"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg text-muted-foreground hover:text-foreground py-2 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}

            <Button onClick={handleContactClick}>
              Contact Me
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};