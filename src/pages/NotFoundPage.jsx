import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <Layout>
      <SeoHead
        title="Página no encontrada | Piscinas Wilde"
        description="La página que buscás no existe o fue movida. Volvé al inicio de Piscinas Wilde."
        path="/404"
        noindex
      />

      <section className="bg-brand-sand pt-36 pb-24">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-navy text-sky-300">
            <Compass className="h-8 w-8" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-extrabold text-brand-navy sm:text-4xl">
            No encontramos esa página
          </h1>
          <p className="mt-3 text-base text-slate-600">
            El enlace puede haber cambiado. Podés continuar explorando nuestras secciones principales:
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-white hover:bg-brand-royal"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Ir al inicio</span>
            </Link>
            <Link
              to="/piscinas-hormigon"
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-brand-navy hover:border-brand-ocean"
            >
              Piscinas de Hormigón
            </Link>
            <Link
              to="/piscinas-fibra"
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-brand-navy hover:border-brand-ocean"
            >
              Piscinas de Fibra
            </Link>
            <Link
              to="/servicios"
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-brand-navy hover:border-brand-ocean"
            >
              Servicios
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
