import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Training', href: '#training' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#080808]/90 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-display text-2xl sm:text-[26px] font-extrabold tracking-wider uppercase text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF5A1F] focus-visible:outline-offset-4"
        >
          GRAVITY <span className="text-[#FF5A1F]">FITNESS CLUB</span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#BDBDBD] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#FF5A1F] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-[#FF5A1F] focus-visible:outline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#enquiry"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#FF5A1F] hover:bg-[#FF733F] text-white font-display font-bold text-sm tracking-wider uppercase rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            JOIN NOW
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#FF5A1F] transition-colors rounded-sm border border-white/15 bg-[#151515]/80 focus-visible:outline-2 focus-visible:outline-[#FF5A1F]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#080808] border-b border-white/10 px-4 pt-3 pb-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3.5 text-base font-medium text-[#BDBDBD] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4">
            <a
              href="#enquiry"
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center px-6 py-3 bg-[#FF5A1F] hover:bg-[#FF733F] text-white font-display font-bold text-base tracking-wider uppercase rounded-sm transition-colors"
            >
              JOIN NOW
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
