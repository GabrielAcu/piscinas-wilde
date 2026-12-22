import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../config/brand';

const SERVICE_OPTIONS = [
  'Piscina de Hormigón Armado',
  'Piscina de Fibra',
  'Remodelación / Reparación de pérdidas',
  'Pintura y Revestimientos',
  'Bombas, Filtros o Electricidad',
  'Limpieza y Mantenimiento',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      'Hola Piscinas Wilde! Quiero pedir un presupuesto.',
      name ? `• Nombre: ${name}` : null,
      neighborhood ? `• Zona / Localidad: ${neighborhood}` : null,
      `• Consulta: ${service}`,
      details ? `• Detalles / Medidas: ${details}` : null,
    ].filter(Boolean);

    window.open(getWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contacto" className="bg-brand-sand py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
              Pedí tu presupuesto
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Hablemos de tu proyecto
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Contanos qué espacio tenés o qué necesita tu pileta y te asesoramos de forma
              personalizada. Tu proyecto empieza con una buena decisión.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    WhatsApp Directo
                  </div>
                  <div className="font-display text-lg font-extrabold text-brand-navy">
                    {BRAND.whatsappDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-sky-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-sky-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Correo electrónico
                  </div>
                  <div className="font-semibold text-brand-navy">{BRAND.email}</div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-brand-ocean">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Zona de trabajo
                  </div>
                  <div className="font-semibold text-brand-navy">{BRAND.location}</div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {BRAND.coverageAreas.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-brand-ocean">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Atención
                  </div>
                  <div className="text-sm font-semibold text-brand-navy">
                    Lunes a Viernes de 9 a 17 hs
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Presupuesto orientativo por WhatsApp sin cargo · Visitas técnicas según distancia (100% descontable si se realiza el trabajo).
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-water sm:p-9"
            >
              <h3 className="font-display text-2xl font-extrabold text-brand-navy">
                Pedí tu presupuesto por WhatsApp
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Completá estos datos rápidos y se abre el chat listo para enviarnos tu consulta.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="pw-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Tu nombre
                  </label>
                  <input
                    id="pw-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej: Martín"
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-ocean focus:ring-2 focus:ring-sky-200"
                  />
                </div>

                <div>
                  <label htmlFor="pw-zone" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Localidad / Barrio
                  </label>
                  <input
                    id="pw-zone"
                    type="text"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Ej: Wilde, Quilmes, Avellaneda..."
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-ocean focus:ring-2 focus:ring-sky-200"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="pw-service" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  ¿Qué estás buscando?
                </label>
                <select
                  id="pw-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-ocean focus:ring-2 focus:ring-sky-200"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label htmlFor="pw-details" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Medidas aproximadas o comentario
                </label>
                <textarea
                  id="pw-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Ej: Tengo un patio de 8x4m y quiero consultar por piscina de hormigón con playa húmeda..."
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-ocean focus:ring-2 focus:ring-sky-200"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-emerald-500 px-6 py-4 text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-600"
              >
                <Send className="h-5 w-5" />
                <span>Enviar consulta por WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
