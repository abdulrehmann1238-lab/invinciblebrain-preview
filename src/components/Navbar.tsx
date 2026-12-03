import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, Search } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import { SearchOverlay } from './SearchOverlay';

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Brain Health', to: '/brain-health' },
  { label: 'Research', to: '/research' },
  { label: 'Insights', to: '/insights' },
  { label: 'Resources', to: '/resources' }
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isDarkHeroRoute = pathname === '/';
  const useLightText = isDarkHeroRoute && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-500 ease-editorial ${
          scrolled || !isDarkHeroRoute
            ? 'bg-ivory/95 backdrop-blur-md border-b border-hairline/90'
            : 'bg-transparent border-b border-ivory/10'
        }`}
      >
        <div className="container-editorial h-full flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link
            to="/"
            aria-label="Invincible Brain — Home"
            className="group flex items-center gap-3 shrink-0 focus-visible:outline-bronze"
          >
            <svg
              aria-hidden="true"
              width="26"
              height="26"
              viewBox="0 0 64 64"
              fill="none"
              className="transition-transform duration-500 ease-editorial group-hover:scale-105"
            >
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="#B18B65"
                strokeWidth="1.4"
                strokeOpacity={useLightText ? '0.75' : '0.85'}
              />
              <path
                d="M21 33c0-7.2 4.6-12.5 11-12.5S43 25.8 43 33c0 5.3-3.2 9.4-7.6 10.7V48h-6.8v-4.3C24.2 42.4 21 38.3 21 33Z"
                stroke={useLightText ? '#F7F5EF' : '#172522'}
                strokeWidth="1.7"
              />
              <path
                d="M32 20.5V43.5M26 29.5c2 1.2 4 1.2 6 0M32 34.5c2-1 4-1 6 0"
                stroke="#B18B65"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span
              className={`font-editorial text-[1.15rem] sm:text-[1.28rem] tracking-[0.22em] uppercase transition-colors duration-300 ${
                useLightText ? 'text-ivory' : 'text-forest'
              }`}
            >
              Invincible Brain
            </span>
          </Link>

          {/* Desktop Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-underline text-[0.84rem] font-medium tracking-[0.04em] transition-colors duration-300 ${
                    useLightText
                      ? isActive
                        ? 'text-ivory'
                        : 'text-ivory/80 hover:text-ivory'
                      : isActive
                        ? 'text-forest'
                        : 'text-charcoal/75 hover:text-forest'
                  }`
                }
                data-active={
                  item.to === '/'
                    ? pathname === '/'
                    : pathname === item.to || pathname.startsWith(`${item.to}/`)
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search articles and resources"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 ${
                useLightText
                  ? 'border-ivory/25 text-ivory/85 hover:border-bronze hover:text-ivory'
                  : 'border-hairline text-charcoal/80 hover:border-forest hover:text-forest'
              }`}
            >
              <Search className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <Link
              to="/contact"
              className={`group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[0.8rem] font-medium tracking-[0.08em] uppercase transition-all duration-300 ease-editorial active:scale-[0.98] ${
                useLightText
                  ? 'border border-ivory/35 text-ivory hover:bg-ivory hover:text-forest hover:border-ivory'
                  : 'bg-forest text-ivory hover:bg-evergreen border border-forest'
              }`}
            >
              <span>Get in Touch</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.7}
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden flex h-10 w-10 items-center justify-center border transition-colors duration-300 ${
                useLightText
                  ? 'border-ivory/30 text-ivory hover:border-bronze'
                  : 'border-hairline text-forest hover:border-forest'
              }`}
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} onOpenSearch={() => { setMobileOpen(false); setSearchOpen(true); }} />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
