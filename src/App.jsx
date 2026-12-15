import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { HormigonPage } from './pages/HormigonPage';
import { FibraPage } from './pages/FibraPage';
import { ServiciosPage } from './pages/ServiciosPage';
import { ObrasPage } from './pages/ObrasPage';
import { ZonasPage } from './pages/ZonasPage';
import { ContactoPage } from './pages/ContactoPage';
import { AdminPage } from './pages/AdminPage';
import { PresupuestoViewPage } from './pages/PresupuestoViewPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { REDIRECT_RULES } from './data/seoRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/piscinas-hormigon" element={<HormigonPage />} />
        <Route path="/piscinas-fibra" element={<FibraPage />} />
        <Route path="/servicios" element={<ServiciosPage />} />
        <Route path="/obras" element={<ObrasPage />} />
        <Route path="/zonas" element={<ZonasPage />} />
        <Route path="/zonas/:ciudad" element={<ZonasPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/presupuesto" element={<PresupuestoViewPage />} />
        <Route path="/presupuesto/:slug" element={<PresupuestoViewPage />} />
        <Route path="/admin" element={<AdminPage />} />

        {REDIRECT_RULES.map((rule) => (
          <Route
            key={rule.source}
            path={rule.source}
            element={<Navigate to={rule.destination} replace />}
          />
        ))}

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
