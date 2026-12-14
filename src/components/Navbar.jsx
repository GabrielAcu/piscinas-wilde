import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND, getWhatsAppUrl } from '../config/brand';

const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Hormigón', to: '/piscinas-hormigon' },
  { label: 'Fibra', to: '/piscinas-fibra' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Obras', to: '/obras' },
  { label: 'Zonas', to: '/zonas' },
  { label: 'Contacto', to: '/contacto' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2.5'
          : 'bg-gradient-to-b from-brand-deep/85 via-brand-deep/45 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Inicio Piscinas Wilde">
          <BrandLogo size={42} light={!scrolled} />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  scrolled
                    ? isActive
                      ? 'text-brand-ocean'
                      : 'text-slate-700 hover:text-brand-ocean'
                    : isActive
                      ? 'text-sky-300'
                      : 'text-white/90 hover:text-sky-300'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-emerald-600"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{BRAND.whatsappDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center rounded-xl p-2 transition lg:hidden ${
            scrolled ? 'text-brand-navy hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-semibold ${
                    isActive
                      ? 'bg-sky-50 text-brand-ocean'
                      : 'text-slate-800 hover:bg-sky-50 hover:text-brand-ocean'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3.5 text-base font-bold text-white shadow"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Pedir presupuesto sin cargo</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
