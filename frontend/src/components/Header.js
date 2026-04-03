import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', path: '/' },
    { name: 'Hakkımızda', path: '/hakkimizda' },
    { name: 'Hizmetler', path: '/hizmetler' },
    { name: 'Projeler', path: '/projeler' },
    { name: 'İletişim', path: '/iletisim' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glassmorphic' : 'bg-transparent'
      }`}
      data-testid="main-header"
    >
      <nav className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center" data-testid="logo-link">
          <img 
            src="https://static.prod-images.emergentagent.com/jobs/1b327e7c-19cf-4c85-bed7-e7541620f8e8/images/95ed89af96ff4e556a5584d3fed021db5a25475d824bbd378808602693202d37.png" 
            alt="Konya İnşaat Mühendislik" 
            className="h-12 md:h-14"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              data-testid={`nav-${link.name.toLowerCase().replace(' ', '-')}`}
              className={`text-sm font-light tracking-wide transition-colors duration-200 ${
                location.pathname === link.path
                  ? 'text-[#C5A059]'
                  : 'text-[#F5F5F7] hover:text-[#C5A059]'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          to="/iletisim"
          data-testid="header-cta-button"
          className="hidden lg:block bg-[#C5A059] hover:bg-[#D4AF37] text-black px-6 py-2.5 text-sm font-medium transition-all duration-200 hover:scale-105"
        >
          İletişime Geç
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-[#F5F5F7] p-2"
          data-testid="mobile-menu-toggle"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glassmorphic border-t border-white/10"
            data-testid="mobile-menu"
          >
            <div className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${link.name.toLowerCase().replace(' ', '-')}`}
                  className={`text-base font-light py-2 ${
                    location.pathname === link.path
                      ? 'text-[#C5A059]'
                      : 'text-[#F5F5F7]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/iletisim"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-[#C5A059] text-black px-6 py-3 text-center text-sm font-medium mt-2"
                data-testid="mobile-cta-button"
              >
                İletişime Geç
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
