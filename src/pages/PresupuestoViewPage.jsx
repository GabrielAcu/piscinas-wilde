import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  MapPin,
  MessageCircle,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { SeoHead } from '../components/SeoHead';
import { BRAND, getWhatsAppUrl } from '../config/brand';
import { downloadQuotePdf } from '../utils/generateQuotePdf';
import {
  calcQuoteTotals,
  decodeQuotePayload,
  formatMoney,
  normalizeQuoteFromDb,
} from '../utils/quoteUtils';

export function PresupuestoViewPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const encoded = searchParams.get('d');
      if (encoded) {
        const decoded = decodeQuotePayload(encoded);
        if (decoded) {
          setQuote(decoded);
          setLoading(false);
          return;
        }
      }

      if (slug) {
        try {
          const res = await fetch(`/api/quotes?slug=${encodeURIComponent(slug)}`);
          if (res.ok) {
            const data = await res.json();
            if (!cancelled && data?.quote) {
              setQuote(normalizeQuoteFromDb(data.quote));
              setLoading(false);
              return;
            }
          }
        } catch {
          // error handled below
        }
      }

      if (!cancelled) {
        setNotFound(true);
        setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [slug, searchParams]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-sand text-sm font-semibold text-brand-navy">
        Cargando presupuesto...
      </div>
    );
  }

  if (notFound || !quote) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-brand-sand px-4 text-center">
        <SeoHead
          title="Presupuesto no encontrado | Piscinas Wilde"
          description="El enlace del presupuesto no es válido o expiró."
          path="/presupuesto"
          noindex
        />
        <BrandLogo size={46} />
        <h1 className="mt-6 font-display text-2xl font-extrabold text-brand-navy">
          No pudimos abrir este presupuesto
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-600">
          Es posible que el enlace esté incompleto. Escribinos por WhatsApp y te lo reenviamos al
          instante.
        </p>
        <div className="mt-6 flex gap-3">
          <a
            href={getWhatsAppUrl('Hola Piscinas Wilde! Necesito que me reenvíen mi presupuesto.')}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white"
          >
            Pedir por WhatsApp
          </a>
          <Link
            to="/"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-brand-navy"
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    );
  }

  const { subtotal, discount, total } = calcQuoteTotals(
    quote.items,
    quote.discount,
    quote.totalOverride
  );
  const isExecutive = quote.presentationMode === 'executive';
  const formattedDate = quote.createdAt
    ? new Date(quote.createdAt).toLocaleDateString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('es-AR');

  return (
    <div className="min-h-screen bg-brand-sand py-6 px-3 sm:py-10 sm:px-6 print:bg-white print:p-0">
      <SeoHead
        title={`Presupuesto ${quote.quoteNumber} — ${quote.clientName} | Piscinas Wilde`}
        description={`Presupuesto personalizado de ${BRAND.name} para ${quote.clientName}.`}
        path="/presupuesto"
        noindex
      />

      {/* Barra superior de acciones (no sale en el PDF) */}
      <div className="mx-auto mb-5 flex max-w-4xl flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          to="/"
          className="text-xs font-bold text-slate-600 hover:text-brand-ocean"
        >
          ← Ir a Piscinas Wilde
        </Link>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => downloadQuotePdf(quote)}
            className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-brand-royal sm:text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Descargar PDF</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-brand-navy transition hover:border-brand-ocean sm:text-sm"
          >
            <Printer className="h-4 w-4" />
            <span>Imprimir</span>
          </button>

          <a
            href={getWhatsAppUrl(
              `Hola Piscinas Wilde! Revisé el presupuesto ${quote.quoteNumber} (${formatMoney(
                total,
                quote.currency
              )}) para ${quote.clientName} y quiero avanzar / consultar.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-emerald-600 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Aceptar / Consultar</span>
          </a>
        </div>
      </div>

      {/* Documento oficial del presupuesto */}
      <article className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-water print:max-w-none print:rounded-none print:border-0 print:shadow-none">
        {/* Encabezado marca */}
        <header className="bg-water-gradient px-6 py-7 text-white sm:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <BrandLogo size={48} light />

            <div className="text-left sm:text-right">
              <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
                Presupuesto Oficial
              </div>
              <div className="mt-1 font-display text-2xl font-extrabold">{quote.quoteNumber}</div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-sky-100/85 sm:justify-end">
                <Calendar className="h-3.5 w-3.5" />
                <span>Fecha: {formattedDate} · Validez: {quote.validDays || 15} días</span>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 sm:p-10">
          {/* Datos del cliente y proyecto */}
          <div className="grid gap-6 rounded-2xl border border-slate-200 bg-brand-sand p-5 sm:grid-cols-2">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Preparado para
              </div>
              <div className="mt-1 font-display text-xl font-extrabold text-brand-navy">
                {quote.clientName}
              </div>
              {quote.clientLocation && (
                <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-brand-ocean" />
                  <span>{quote.clientLocation}</span>
                </div>
              )}
              {quote.clientPhone && (
                <div className="mt-0.5 text-xs text-slate-500">Tel: {quote.clientPhone}</div>
              )}
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Proyecto / Alcance
              </div>
              <div className="mt-1 font-display text-base font-bold text-brand-navy">
                {quote.projectTitle}
              </div>
              {quote.estimatedTime && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-brand-ocean">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Plazo estimado: {quote.estimatedTime}</span>
                </div>
              )}
            </div>
          </div>

          {/* Introducción ejecutiva (si existe) */}
          {quote.intro && (
            <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50/50 p-5 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
              {quote.intro}
            </div>
          )}

          {/* Etapas ejecutivas (sin precios por ítem) o Tabla detallada clásica */}
          {isExecutive ? (
            <div className="mt-7 space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-widest text-brand-ocean">
                Etapas de la obra
              </div>
              {quote.items.map((item, idx) => {
                const bullets = String(item.detail || '')
                  .split(/\r?\n/)
                  .map((l) => l.replace(/^[-•*]\s*/, '').trim())
                  .filter(Boolean);
                const mediaUrl = String(item.mediaUrl || '').trim();
                const isVideo =
                  item.mediaType === 'video' || /\.(mp4|webm|mov)(\?|$)/i.test(mediaUrl);

                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                      {mediaUrl && (
                        <div className="w-full shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm sm:w-44 print:hidden">
                          {isVideo ? (
                            <video
                              src={mediaUrl}
                              controls
                              playsInline
                              muted
                              className="h-44 w-full object-cover sm:h-36"
                            />
                          ) : (
                            <img
                              src={mediaUrl}
                              alt={item.name}
                              loading="lazy"
                              className="h-44 w-full object-cover sm:h-36"
                            />
                          )}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-navy font-display text-sm font-extrabold text-sky-300">
                            {idx + 1}
                          </span>
                          <h3 className="font-display text-base font-extrabold text-brand-navy">
                            {item.name}
                          </h3>
                        </div>
                        {bullets.length > 0 && (
                          <ul className="mt-3.5 space-y-2 pl-1">
                            {bullets.map((b, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-ocean" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Bloque destacado de INVERSIÓN TOTAL */}
              <div className="mt-6 rounded-3xl bg-water-gradient p-6 text-white shadow-water sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
                      Inversión total
                    </div>
                    {discount > 0 && (
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-sky-100/85">
                        <span className="line-through">
                          {formatMoney(subtotal, quote.currency)}
                        </span>
                        <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-bold text-emerald-200">
                          Bonificación: - {formatMoney(discount, quote.currency)}
                        </span>
                      </div>
                    )}
                    <p className="mt-1.5 text-xs text-sky-100/80">
                      Incluye planificación, ejecución integral y puesta en funcionamiento según el
                      alcance detallado.
                    </p>
                  </div>
                  <div className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {formatMoney(total, quote.currency)}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3.5">Descripción</th>
                      <th className="px-3 py-3.5 text-center">Cant.</th>
                      <th className="hidden px-4 py-3.5 text-right sm:table-cell">Unitario</th>
                      <th className="px-4 py-3.5 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {quote.items.map((item, idx) => {
                      const rowTotal = (Number(item.qty) || 0) * (Number(item.unitPrice) || 0);
                      return (
                        <tr key={idx}>
                          <td className="px-4 py-4">
                            <div className="font-bold text-brand-navy">{item.name}</div>
                            {item.detail && (
                              <div className="mt-0.5 text-xs text-slate-500">{item.detail}</div>
                            )}
                          </td>
                          <td className="px-3 py-4 text-center font-semibold text-slate-700">
                            {item.qty}
                          </td>
                          <td className="hidden px-4 py-4 text-right text-slate-600 sm:table-cell">
                            {formatMoney(item.unitPrice, quote.currency)}
                          </td>
                          <td className="px-4 py-4 text-right font-bold text-brand-navy">
                            {formatMoney(rowTotal, quote.currency)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Totales */}
              <div className="mt-6 flex flex-col items-end">
                <div className="w-full max-w-xs space-y-2 rounded-2xl bg-brand-sand p-5">
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Subtotal</span>
                    <span className="font-semibold">{formatMoney(subtotal, quote.currency)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm font-semibold text-emerald-700">
                      <span>Bonificación / Descuento</span>
                      <span>- {formatMoney(discount, quote.currency)}</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between border-t border-slate-200 pt-3">
                    <span className="font-display text-sm font-extrabold uppercase text-brand-navy">
                      Total
                    </span>
                    <span className="font-display text-2xl font-extrabold text-brand-navy">
                      {formatMoney(total, quote.currency)}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Condiciones y notas */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {quote.paymentTerms && (
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-ocean">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Forma de pago</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {quote.paymentTerms}
                </p>
              </div>
            )}

            {quote.notes && (
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-ocean">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Alcance y garantía</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                  {quote.notes}
                </p>
              </div>
            )}
          </div>

          {/* Pie de documento */}
          <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
            <div>
              <strong>{BRAND.name}</strong> · {BRAND.location}
            </div>
            <div>
              WhatsApp: <strong>{BRAND.whatsappDisplay}</strong> · {BRAND.email}
            </div>
          </footer>
        </div>
      </article>
    </div>
  );
}
