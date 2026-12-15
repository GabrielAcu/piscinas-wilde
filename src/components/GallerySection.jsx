import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  MapPin,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import { DEFAULT_GALLERY, FALLBACK_POOL_IMAGE } from '../data/siteContent';
import { BRAND, getWhatsAppUrl } from '../config/brand';

const FILTER_TABS = ['Todos', 'Hormigón', 'Fibra', 'Remodelación', 'Mantenimiento', 'Videos'];

function normalizeItem(item) {
  return {
    id: item.id,
    title: item.title,
    category: item.category || 'Hormigón',
    mediaType: item.mediaType || item.media_type || 'image',
    url: item.url,
    fallbackUrl: item.fallbackUrl || FALLBACK_POOL_IMAGE,
    thumbnailUrl: item.thumbnailUrl || item.thumbnail_url || '',
    location: item.location || 'Wilde / Zona Sur',
    description: item.description || '',
  };
}

export function GallerySection() {
  const [items, setItems] = useState(DEFAULT_GALLERY.map(normalizeItem));
  const [filter, setFilter] = useState('Todos');
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function loadMedia() {
      try {
        const res = await fetch('/api/media');
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && Array.isArray(data.items) && data.items.length > 0) {
          setItems(data.items.map(normalizeItem));
        }
      } catch {
        // Fallback silencioso a DEFAULT_GALLERY si no hay DB conectada
      }
    }
    loadMedia();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'Todos') return items;
    if (filter === 'Videos') return items.filter((i) => i.mediaType === 'video');
    return items.filter((i) => i.category === filter);
  }, [items, filter]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered.length]);

  return (
    <section id="obras" className="bg-brand-sand py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
              Más fotos, menos vueltas
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Obras Realizadas
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setFilter(tab);
                    setActiveIndex(null);
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? 'bg-brand-navy text-white shadow'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-brand-ocean'
                  }`}
                >
                  {tab === 'Videos' && <Film className="h-3.5 w-3.5" />}
                  <span>{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-display text-base font-bold text-brand-navy">
              Todavía no hay publicaciones cargadas en “{filter}”.
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Probá con otra categoría o mirá los videos diarios en Instagram y TikTok.
            </p>
          </div>
        ) : (
          <>
            <p className="mt-4 text-xs font-semibold text-brand-ocean lg:hidden">
              Deslizá horizontalmente para ver más fotos →
            </p>

            {/* En celular: carrusel horizontal con swipe táctil. En PC: grilla 4 columnas */}
            <div className="mt-3 flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mt-8 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative w-[76vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl bg-brand-deep text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-water lg:w-auto lg:max-w-none"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    {item.mediaType === 'video' ? (
                      <>
                        <video
                          src={item.url}
                          poster={item.thumbnailUrl || undefined}
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-brand-deep/35">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-brand-navy shadow-lg">
                            <Play className="ml-0.5 h-5 w-5 fill-current" />
                          </span>
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.url}
                        alt={item.title}
                        onError={(e) => {
                          e.currentTarget.src = item.fallbackUrl || FALLBACK_POOL_IMAGE;
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/20 to-transparent" />

                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-navy shadow">
                      {item.category}
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-sky-200">
                        <MapPin className="h-3 w-3" />
                        <span>{item.location}</span>
                      </div>
                      <h3 className="mt-0.5 font-display text-sm font-extrabold leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 sm:flex-row">
          <p className="text-center text-xs font-bold text-brand-navy sm:text-left sm:text-sm">
            Seguinos para ver videos diarios de obras en proceso:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <a
              href={BRAND.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:border-pink-300 hover:bg-pink-50 hover:text-pink-700"
            >
              <span>Instagram</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={BRAND.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-900 hover:text-white"
            >
              <span>TikTok</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={BRAND.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <span>Facebook</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deep/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-deep/75 text-white transition hover:bg-brand-deep"
              aria-label="Cerrar vista"
            >
              <X className="h-5 w-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
                  }
                  className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-brand-deep/70 text-white transition hover:bg-brand-deep"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % filtered.length)}
                  className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-brand-deep/70 text-white transition hover:bg-brand-deep"
                  aria-label="Siguiente"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="aspect-video w-full bg-black">
              {activeItem.mediaType === 'video' ? (
                <video
                  src={activeItem.url}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <img
                  src={activeItem.url}
                  alt={activeItem.title}
                  onError={(e) => {
                    e.currentTarget.src = activeItem.fallbackUrl || FALLBACK_POOL_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-ocean">
                  <span>{activeItem.category}</span>
                  <span>·</span>
                  <span>{activeItem.location}</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-extrabold text-brand-navy">
                  {activeItem.title}
                </h3>
                {activeItem.description && (
                  <p className="mt-1 text-sm text-slate-600">{activeItem.description}</p>
                )}
              </div>

              <a
                href={getWhatsAppUrl(
                  `Hola Piscinas Wilde! Vi el proyecto "${activeItem.title}" en su web y quiero pedir un presupuesto similar.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Consultar proyecto similar</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
