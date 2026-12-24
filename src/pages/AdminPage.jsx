import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  CloudUpload,
  Database,
  FileText,
  Film,
  Image as ImageIcon,
  KeyRound,
  Lock,
  LogOut,
  Moon,
  Plus,
  Sun,
  Trash2,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { SeoHead } from '../components/SeoHead';
import { QuoteBuilder } from '../components/QuoteBuilder';
import { DEFAULT_GALLERY } from '../data/siteContent';

const CATEGORIES = ['Hormigón', 'Fibra', 'Remodelación', 'Mantenimiento'];
const TOKEN_KEY = 'pw_admin_token';

async function safeJson(res) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('pw_admin_dark') !== 'false');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [googleClientId, setGoogleClientId] = useState('');
  const [showForgotHelp, setShowForgotHelp] = useState(false);
  const googleBtnRef = useRef(null);

  const [showChangePass, setShowChangePass] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passStatus, setPassStatus] = useState('');
  const [passError, setPassError] = useState('');
  const [passSaving, setPassSaving] = useState(false);

  const [activeTab, setActiveTab] = useState('quotes');
  const [dbConfigured, setDbConfigured] = useState(null);
  const [cloudinaryConfigured, setCloudinaryConfigured] = useState(false);
  const [items, setItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(true);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Hormigón');
  const [location, setLocation] = useState('Wilde, Buenos Aires');
  const [description, setDescription] = useState('');
  const [mediaType, setMediaType] = useState('image');
  const [externalUrl, setExternalUrl] = useState('');
  const [file, setFile] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  async function fetchGallery() {
    setLoadingItems(true);
    try {
      const res = await fetch('/api/media');
      if (!res.ok) {
        setDbConfigured(false);
        setItems(DEFAULT_GALLERY);
        return;
      }
      const data = await safeJson(res);
      if (!data) {
        setDbConfigured(false);
        setItems(DEFAULT_GALLERY);
        return;
      }
      setDbConfigured(Boolean(data.configured));
      setCloudinaryConfigured(Boolean(data.cloudinaryConfigured));
      setItems(
        Array.isArray(data.items) && data.items.length > 0 ? data.items : DEFAULT_GALLERY
      );
    } catch {
      setDbConfigured(false);
      setItems(DEFAULT_GALLERY);
    } finally {
      setLoadingItems(false);
    }
  }

  useEffect(() => {
    fetchGallery();
    fetch('/api/auth')
      .then((r) => (r.ok ? safeJson(r) : null))
      .then((d) => {
        if (d?.googleEnabled && d?.googleClientId) {
          setGoogleClientId(d.googleClientId);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (token || !googleClientId) return;

    const handleGoogleCredential = async (response) => {
      if (!response?.credential) return;
      setAuthError('');
      setAuthLoading(true);
      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'google', credential: response.credential }),
        });
        const data = await safeJson(res);
        if (!res.ok || !data?.token) {
          setAuthError(data?.error || 'No se pudo iniciar sesión con Google.');
          return;
        }
        localStorage.setItem(TOKEN_KEY, data.token);
        setToken(data.token);
      } catch {
        setAuthError('No se pudo conectar con /api/auth para validar Google.');
      } finally {
        setAuthLoading(false);
      }
    };

    const renderButton = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: handleGoogleCredential,
      });
      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        width: 360,
        text: 'continue_with',
        shape: 'pill',
        locale: 'es',
      });
    };

    if (window.google?.accounts?.id) {
      renderButton();
      return;
    }

    const existing = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (existing) {
      existing.addEventListener('load', renderButton);
      return () => existing.removeEventListener('load', renderButton);
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = renderButton;
    document.head.appendChild(script);
  }, [token, googleClientId]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPassStatus('');
    setPassError('');
    if (newPassword.trim().length < 6) {
      setPassError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassError('Las contraseñas no coinciden.');
      return;
    }
    setPassSaving(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action: 'change_password', newPassword: newPassword.trim() }),
      });
      const data = await safeJson(res);
      if (!res.ok) {
        setPassError(data?.error || 'No se pudo cambiar la contraseña.');
        return;
      }
      setPassStatus('Contraseña actualizada correctamente en Neon DB.');
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      setPassError('Error de conexión al guardar la nueva contraseña.');
    } finally {
      setPassSaving(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await safeJson(res);
      if (!res.ok || !data?.token) {
        if (res.status === 404 || !data) {
          setAuthError(
            'Las funciones /api están disponibles en la web desplegada en Vercel (https://piscinas-wilde.vercel.app/admin).'
          );
        } else {
          setAuthError(data.error || 'Contraseña incorrecta');
        }
        return;
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPassword('');
    } catch {
      setAuthError('No se pudo conectar con /api/auth');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
  };

  const handleFileChange = (selectedFile) => {
    setFile(selectedFile || null);
    if (selectedFile) {
      setMediaType(selectedFile.type.startsWith('video/') ? 'video' : 'image');
    }
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    setStatusMessage('');
    setErrorMessage('');

    if (!title.trim()) {
      setErrorMessage('Ingresá un título para la obra.');
      return;
    }

    if (!file && !externalUrl.trim()) {
      setErrorMessage('Seleccioná una foto/video o pegá una URL directa.');
      return;
    }

    setSubmitting(true);
    try {
      let finalUrl = externalUrl.trim();
      let finalMediaType = mediaType;
      let publicId = '';
      let thumbnailUrl = '';

      if (file) {
        const sigRes = await fetch('/api/upload-signature', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const sig = await safeJson(sigRes);
        if (!sigRes.ok || !sig) {
          throw new Error(sig?.error || 'No se pudo obtener firma de subida.');
        }
        if (!sig.configured) {
          throw new Error(
            'Cloudinary no está configurado aún. Configurá CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY y CLOUDINARY_API_SECRET en Vercel, o pegá una URL externa.'
          );
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('api_key', sig.apiKey);
        formData.append('timestamp', String(sig.timestamp));
        formData.append('folder', sig.folder);
        formData.append('signature', sig.signature);

        const resourceType = file.type.startsWith('video/') ? 'video' : 'image';
        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${sig.cloudName}/${resourceType}/upload`,
          { method: 'POST', body: formData }
        );
        const uploaded = await uploadRes.json();
        if (!uploadRes.ok || !uploaded.secure_url) {
          throw new Error(uploaded.error?.message || 'Error subiendo archivo a Cloudinary');
        }

        finalUrl = uploaded.secure_url;
        finalMediaType = resourceType;
        publicId = uploaded.public_id || '';
        if (resourceType === 'video' && uploaded.public_id) {
          thumbnailUrl = `https://res.cloudinary.com/${sig.cloudName}/video/upload/so_1/${uploaded.public_id}.jpg`;
        }
      }

      const saveRes = await fetch('/api/media', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          category,
          location: location.trim() || 'Wilde, Buenos Aires',
          description: description.trim(),
          mediaType: finalMediaType,
          url: finalUrl,
          publicId,
          thumbnailUrl,
        }),
      });
      const saved = await safeJson(saveRes);
      if (!saveRes.ok) {
        throw new Error(saved?.error || 'No se pudo guardar en Neon PostgreSQL.');
      }

      setTitle('');
      setDescription('');
      setExternalUrl('');
      setFile(null);
      setStatusMessage('¡Publicación agregada a la galería!');
      await fetchGallery();
    } catch (err) {
      setErrorMessage(err.message || 'Error al publicar.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (String(id).startsWith('demo-')) return;
    setErrorMessage('');
    try {
      const res = await fetch(`/api/media?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await safeJson(res);
      if (!res.ok) {
        throw new Error(data?.error || 'No se pudo eliminar');
      }
      await fetchGallery();
    } catch (err) {
      setErrorMessage(err.message || 'Error al eliminar');
    }
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('pw_admin_dark', String(next));
      return next;
    });
  };

  return (
    <div className={`min-h-screen bg-brand-sand ${darkMode ? 'pw-admin-dark' : ''}`}>
      <SeoHead
        title="Panel de Obras y Presupuestos | Piscinas Wilde"
        description="Administración interna de presupuestos, fotos y videos de Piscinas Wilde."
        path="/admin"
        noindex
      />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-3">
            <BrandLogo size={38} light={darkMode} />
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleDarkMode}
              title={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              {darkMode ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{darkMode ? 'Claro' : 'Oscuro'}</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Volver al sitio</span>
            </Link>
            {token && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setShowChangePass((v) => !v);
                    setPassError('');
                    setPassStatus('');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-bold text-brand-ocean hover:bg-sky-100"
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  <span>Cambiar clave</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Salir</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-brand-navy">
              Panel Piscinas Wilde
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Creá presupuestos personalizados en PDF/WhatsApp y administrá fotos y videos de obras.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
                dbConfigured
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-800'
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              <span>{dbConfigured ? 'Neon DB conectado' : 'Modo instantáneo (sin Neon)'}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
                cloudinaryConfigured
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-800'
              }`}
            >
              <CloudUpload className="h-3.5 w-3.5" />
              <span>
                {cloudinaryConfigured ? 'Cloudinary conectado' : 'Cloudinary sin configurar'}
              </span>
            </span>
          </div>
        </div>

        {!token ? (
          <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-water">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy text-sky-300">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-xl font-extrabold text-brand-navy">
              Ingresar al panel
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ingresá con tu cuenta de Google autorizada o con tu contraseña de administrador.
            </p>

            {googleClientId && (
              <div className="mt-5">
                <div ref={googleBtnRef} className="flex justify-center" />
                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    o con contraseña
                  </span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="admin-pass"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  Contraseña
                </label>
                <input
                  id="admin-pass"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand-ocean focus:ring-2 focus:ring-sky-200"
                />
              </div>

              {authError && (
                <div className="rounded-xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-xl bg-brand-navy py-3.5 text-sm font-bold text-white transition hover:bg-brand-royal disabled:opacity-60"
              >
                {authLoading ? 'Verificando...' : 'Ingresar'}
              </button>
            </form>

            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setShowForgotHelp((v) => !v)}
                className="text-xs font-semibold text-brand-ocean hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </button>
              {showForgotHelp && (
                <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/70 p-3 text-left text-xs leading-relaxed text-slate-600">
                  {googleClientId
                    ? 'Podés entrar directo con el botón de Google de arriba usando tu correo autorizado y cambiar la contraseña desde "Cambiar clave".'
                    : 'Podés iniciar sesión con tu cuenta de Google (una vez cargado GOOGLE_CLIENT_ID en Vercel) o restablecer ADMIN_PASSWORD desde Vercel → Settings → Environment Variables.'}
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            {showChangePass && (
              <form
                onSubmit={handleChangePassword}
                className="mb-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-extrabold text-brand-navy">
                    Cambiar contraseña de administrador
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowChangePass(false)}
                    className="text-xs font-bold text-slate-500 hover:text-slate-700"
                  >
                    Cerrar
                  </button>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Nueva contraseña (mín. 6)"
                    className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-ocean"
                  />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repetir nueva contraseña"
                    className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-ocean"
                  />
                  <button
                    type="submit"
                    disabled={passSaving}
                    className="rounded-xl bg-brand-navy px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-royal disabled:opacity-60"
                  >
                    {passSaving ? 'Guardando...' : 'Guardar nueva clave'}
                  </button>
                </div>
                {passError && (
                  <p className="mt-3 text-xs font-semibold text-rose-600">{passError}</p>
                )}
                {passStatus && (
                  <p className="mt-3 text-xs font-semibold text-emerald-700">{passStatus}</p>
                )}
              </form>
            )}
            <div className="mb-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('quotes')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  activeTab === 'quotes'
                    ? 'bg-brand-navy text-white shadow'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-ocean'
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Presupuestos Personalizados</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('media')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  activeTab === 'media'
                    ? 'bg-brand-navy text-white shadow'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-ocean'
                }`}
              >
                <ImageIcon className="h-4 w-4" />
                <span>Obras (Fotos y Videos)</span>
              </button>
            </div>

            {activeTab === 'quotes' ? (
              <QuoteBuilder token={token} dbConfigured={dbConfigured} />
            ) : (
              <div className="grid gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handlePublish}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
                >
                  <h2 className="font-display text-lg font-extrabold text-brand-navy">
                    Nueva foto o video
                  </h2>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Archivo (Foto o Video)
                      </label>
                      <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center transition hover:border-brand-ocean hover:bg-sky-50/40">
                        <CloudUpload className="h-7 w-7 text-brand-ocean" />
                        <span className="mt-2 text-xs font-bold text-brand-navy">
                          {file ? file.name : 'Tocá para elegir foto o video del celular / PC'}
                        </span>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          className="hidden"
                          onChange={(e) => handleFileChange(e.target.files?.[0])}
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        O URL directa (opcional si no subís archivo)
                      </label>
                      <input
                        type="url"
                        value={externalUrl}
                        onChange={(e) => setExternalUrl(e.target.value)}
                        placeholder="https://..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Título de la obra *
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ej: Piscina 8x4 con playa húmeda"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                          Categoría
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-ocean"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                          Tipo
                        </label>
                        <select
                          value={mediaType}
                          onChange={(e) => setMediaType(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-ocean"
                        >
                          <option value="image">Foto</option>
                          <option value="video">Video</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Localidad
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Descripción breve
                      </label>
                      <textarea
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Detalles de terminación, bomba, iluminación..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
                      />
                    </div>

                    {errorMessage && (
                      <div className="rounded-xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                        {errorMessage}
                      </div>
                    )}

                    {statusMessage && (
                      <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>{statusMessage}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-navy py-3.5 text-sm font-bold text-white transition hover:bg-brand-royal disabled:opacity-60"
                    >
                      <Plus className="h-4 w-4" />
                      <span>{submitting ? 'Subiendo y guardando...' : 'Publicar en galería'}</span>
                    </button>
                  </div>
                </form>

                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
                  <h2 className="font-display text-lg font-extrabold text-brand-navy">
                    Publicaciones actuales ({items.length})
                  </h2>
                  {loadingItems ? (
                    <p className="mt-4 text-sm text-slate-500">Cargando galería...</p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {items.map((item) => {
                        const isDemo = String(item.id).startsWith('demo-');
                        const isVideo = (item.mediaType || item.media_type) === 'video';
                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-3"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div className="flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
                                {isVideo ? (
                                  <Film className="h-6 w-6 text-brand-ocean" />
                                ) : (
                                  <img
                                    src={item.url}
                                    alt={item.title}
                                    className="h-full w-full object-cover"
                                  />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 text-[11px] font-bold uppercase text-brand-ocean">
                                  {isVideo ? (
                                    <Film className="h-3 w-3" />
                                  ) : (
                                    <ImageIcon className="h-3 w-3" />
                                  )}
                                  <span>{item.category}</span>
                                  {isDemo && (
                                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                                      Demo base
                                    </span>
                                  )}
                                </div>
                                <p className="truncate font-display text-sm font-bold text-brand-navy">
                                  {item.title}
                                </p>
                                <p className="truncate text-xs text-slate-500">{item.location}</p>
                              </div>
                            </div>

                            {!isDemo && (
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className="shrink-0 rounded-xl p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                                aria-label={`Eliminar ${item.title}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
