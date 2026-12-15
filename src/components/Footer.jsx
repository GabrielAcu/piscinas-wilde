import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND } from '../config/brand';
import { ZONA_SUR_CITIES } from '../data/seoRoutes';

export function Footer() {
  return (
    <footer className="bg-brand-deep pb-20 text-sky-100 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <BrandLogo size={44} light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sky-100/75">
              Construcción, remodelación y mantenimiento de piscinas en Wilde y toda Zona Sur.
              Creamos espacios únicos para disfrutar con comodidad, diseño y calidad.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Páginas
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-sky-100/80">
              <li><Link to="/" className="hover:text-sky-300">Inicio</Link></li>
              <li><Link to="/piscinas-hormigon" className="hover:text-sky-300">Piscinas de Hormigón</Link></li>
              <li><Link to="/piscinas-fibra" className="hover:text-sky-300">Piscinas de Fibra</Link></li>
              <li><Link to="/servicios" className="hover:text-sky-300">Servicios y Reparaciones</Link></li>
              <li><Link to="/obras" className="hover:text-sky-300">Obras Realizadas</Link></li>
              <li><Link to="/contacto" className="hover:text-sky-300">Presupuesto Sin Cargo</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Zonas de Cobertura
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-sky-100/80">
              {ZONA_SUR_CITIES.map((city) => (
                <li key={city.slug}>
                  <Link to={`/zonas/${city.slug}`} className="hover:text-sky-300">
                    Piscinas en {city.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/zonas" className="font-semibold text-sky-300 hover:underline">
                  Ver toda Zona Sur
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Redes y Contacto
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-sky-100/80">
              <li>WhatsApp: {BRAND.whatsappDisplay}</li>
              <li>Email: {BRAND.email}</li>
              <li>Wilde, Avellaneda, Buenos Aires</li>
              <li className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={BRAND.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
                >
                  Instagram
                </a>
                <a
                  href={BRAND.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
                >
                  Facebook
                </a>
                <a
                  href={BRAND.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-sky-100/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sky-100/50 transition hover:bg-white/5 hover:text-sky-200"
          >
            <Lock className="h-3 w-3" />
            <span>Panel de obras</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
