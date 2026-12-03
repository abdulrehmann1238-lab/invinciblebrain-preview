import React, { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { navLinks } from './Navbar';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onOpenSearch }) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className={`fixed inset-0 z-[70] bg-forest surface-grain text-ivory transition-all duration-500 ease-editorial lg:hidden ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="container-editorial h-full flex flex-col justify-between py-6 overflow-y-auto">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-ivory/12 pb-5">
          <Link
            to="/"
            onClick={onClose}
            className="font-editorial text-xl tracking-[0.22em] uppercase text-ivory"
          >
            Invincible Brain
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory hover:border-bronze hover:text-bronze transition-colors"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Mobile menu links" className="my-10 flex flex-col gap-2">
          {navLinks.map((item, idx) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              style={{
                transitionDelay: isOpen ? `${80 + idx * 45}ms` : '0ms'
              }}
              className={({ isActive }) =>
                `group flex items-baseline justify-between py-3 border-b border-ivory/10 transition-all duration-500 ease-editorial ${
                  isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                } ${isActive ? 'text-bronze' : 'text-ivory hover:text-bronze'}`
              }
            >
              <span className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
                {item.label}
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-ivory/40 group-hover:text-bronze">
                0{idx + 1}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="space-y-4 pt-4">
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between border border-ivory/20 px-5 py-3.5 text-sm text-ivory/80 hover:border-bronze hover:text-ivory transition-colors"
          >
            <span>Search essays &amp; resources</span>
            <Search className="h-4 w-4 text-bronze" strokeWidth={1.6} />
          </button>

          <Link
            to="/contact"
            onClick={onClose}
            className="w-full flex items-center justify-between bg-bronze px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:bg-ivory transition-colors"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </Link>

          <p className="pt-2 text-xs text-ivory/45 tracking-wide">
            Exploring the science of brain health and human potential.
          </p>
        </div>
      </div>
    </div>
  );
};
