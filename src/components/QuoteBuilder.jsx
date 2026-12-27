import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  MessageCircle,
  Plus,
  Trash2,
} from 'lucide-react';
import { downloadQuotePdf } from '../utils/generateQuotePdf';
import {
  buildQuoteWhatsAppUrl,
  calcQuoteTotals,
  encodeQuotePayload,
  formatMoney,
  normalizeQuoteFromDb,
  QUOTE_TEMPLATES,
  STAGE_MEDIA_PRESETS,
} from '../utils/quoteUtils';

const LOCAL_QUOTES_KEY = 'pw_local_quotes_v1';

function makeDefaultQuoteNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const suffix = String(now.getHours()).padStart(2, '0') + String(now.getMinutes()).padStart(2, '0');
  return `PW-${y}-${suffix}`;
}

export function QuoteBuilder({ token, dbConfigured }) {
  const [quoteNumber, setQuoteNumber] = useState(makeDefaultQuoteNumber);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientLocation, setClientLocation] = useState('');
  const [projectTitle, setProjectTitle] = useState(QUOTE_TEMPLATES[0].projectTitle);
  const [presentationMode, setPresentationMode] = useState(
    QUOTE_TEMPLATES[0].presentationMode || 'executive'
  );
  const [intro, setIntro] = useState(QUOTE_TEMPLATES[0].intro || '');
  const [totalOverride, setTotalOverride] = useState(QUOTE_TEMPLATES[0].totalOverride || 0);
  const [currency, setCurrency] = useState('ARS');
  const [validDays, setValidDays] = useState(QUOTE_TEMPLATES[0].validDays || 15);
  const [estimatedTime, setEstimatedTime] = useState(QUOTE_TEMPLATES[0].estimatedTime);
  const [paymentTerms, setPaymentTerms] = useState(QUOTE_TEMPLATES[0].paymentTerms);
  const [notes, setNotes] = useState(QUOTE_TEMPLATES[0].notes);
  const [discount, setDiscount] = useState(QUOTE_TEMPLATES[0].discount || 0);
  const [items, setItems] = useState(QUOTE_TEMPLATES[0].items);

  const [saving, setSaving] = useState(false);
  const [uploadingIdx, setUploadingIdx] = useState(null);
  const [shareUrl, setShareUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [history, setHistory] = useState([]);

  const totals = useMemo(
    () =>
      calcQuoteTotals(
        items,
        discount,
        presentationMode === 'executive' ? totalOverride : 0
      ),
    [items, discount, presentationMode, totalOverride]
  );

  const currentQuoteObj = useMemo(
    () => ({
      quoteNumber: quoteNumber.trim() || 'PW-2026',
      createdAt: new Date().toISOString(),
      clientName: clientName.trim() || 'Cliente',
      clientPhone: clientPhone.trim(),
      clientLocation: clientLocation.trim(),
      projectTitle: projectTitle.trim() || 'Presupuesto de piscina',
      presentationMode,
      intro: intro.trim(),
      totalOverride: presentationMode === 'executive' ? Number(totalOverride) || 0 : 0,
      currency,
      validDays: Number(validDays) || 15,
      estimatedTime: estimatedTime.trim(),
      paymentTerms: paymentTerms.trim(),
      notes: notes.trim(),
      discount: Number(discount) || 0,
      items: items.map((it) => ({
        name: String(it.name || '').trim(),
        detail: String(it.detail || '').trim(),
        mediaUrl: String(it.mediaUrl || '').trim(),
        mediaType: it.mediaType || 'image',
        qty: Number(it.qty) || 1,
        unitPrice: Number(it.unitPrice) || 0,
      })),
    }),
    [
      quoteNumber,
      clientName,
      clientPhone,
      clientLocation,
      projectTitle,
      presentationMode,
      intro,
      totalOverride,
      currency,
      validDays,
      estimatedTime,
      paymentTerms,
      notes,
      discount,
      items,
    ]
  );

  // URL instantánea codificada (funciona siempre, incluso sin Neon DB conectado aún)
  const instantUrl = useMemo(() => {
    const encoded = encodeQuotePayload(currentQuoteObj);
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `${origin}/presupuesto?d=${encoded}`;
  }, [currentQuoteObj]);

  const activeLink = shareUrl || instantUrl;

  async function loadHistory() {
    let localList = [];
    try {
      localList = JSON.parse(localStorage.getItem(LOCAL_QUOTES_KEY) || '[]');
    } catch {
      localList = [];
    }

    if (dbConfigured && token) {
      try {
        const res = await fetch('/api/quotes', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.quotes)) {
            setHistory(
              data.quotes.map((row) => ({
                ...normalizeQuoteFromDb(row),
                source: 'neon',
              }))
            );
            return;
          }
        }
      } catch {
        // fallback a local
      }
    }
    setHistory(Array.isArray(localList) ? localList : []);
  }

  useEffect(() => {
    loadHistory();
  }, [dbConfigured, token]);

  const applyTemplate = (tpl) => {
    setProjectTitle(tpl.projectTitle);
    setPresentationMode(tpl.presentationMode || 'itemized');
    setIntro(tpl.intro || '');
    setTotalOverride(Number(tpl.totalOverride) || 0);
    setDiscount(Number(tpl.discount) || 0);
    setValidDays(Number(tpl.validDays) || 15);
    setEstimatedTime(tpl.estimatedTime);
    setPaymentTerms(tpl.paymentTerms);
    setNotes(tpl.notes);
    setItems(tpl.items.map((i) => ({ ...i })));
    setShareUrl('');
    setFeedback(`Plantilla "${tpl.label}" cargada.`);
  };

  const updateItem = (idx, field, value) => {
    setItems((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
    setShareUrl('');
  };

  const addItem = () => {
    setItems((prev) => [...prev, { name: '', detail: '', qty: 1, unitPrice: 0 }]);
    setShareUrl('');
  };

  const removeItem = (idx) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((_, i) => i !== idx));
    setShareUrl('');
  };

  const handleStageMediaUpload = async (idx, selectedFile) => {
    if (!selectedFile) return;
    setErrorMsg('');
    setFeedback('');
    setUploadingIdx(idx);
    try {
      const sigRes = await fetch('/api/upload-signature', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const sig = await sigRes.json().catch(() => null);
      if (!sigRes.ok || !sig?.configured) {
        setErrorMsg(
          'Cloudinary no está configurado en Vercel (o tu sesión venció). Podés elegir una foto del desplegable o pegar un enlace.'
        );
        return;
      }

      const isVideo = selectedFile.type.startsWith('video/');
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('api_key', sig.apiKey);
      formData.append('timestamp', String(sig.timestamp));
      formData.append('signature', sig.signature);
      formData.append('folder', sig.folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${sig.cloudName}/${isVideo ? 'video' : 'image'}/upload`,
        { method: 'POST', body: formData }
      );
      const uploaded = await uploadRes.json();
      if (!uploadRes.ok || !uploaded?.secure_url) {
        throw new Error(uploaded?.error?.message || 'Error al subir a Cloudinary');
      }

      updateItem(idx, 'mediaUrl', uploaded.secure_url);
      updateItem(idx, 'mediaType', isVideo ? 'video' : 'image');
      setFeedback(`Archivo subido correctamente para la etapa ${idx + 1}.`);
    } catch (err) {
      setErrorMsg(err?.message || 'No se pudo subir el archivo.');
    } finally {
      setUploadingIdx(null);
    }
  };

  const handleSaveAndBuildLink = async () => {
    setErrorMsg('');
    setFeedback('');

    if (!clientName.trim()) {
      setErrorMsg('Poné el nombre del cliente antes de generar el presupuesto.');
      return;
    }

    setSaving(true);
    try {
      const origin = window.location.origin;

      if (dbConfigured && token) {
        const itemsForDb = [
          ...currentQuoteObj.items,
          {
            __meta: true,
            presentationMode: currentQuoteObj.presentationMode,
            intro: currentQuoteObj.intro,
            totalOverride: currentQuoteObj.totalOverride,
          },
        ];
        const res = await fetch('/api/quotes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...currentQuoteObj,
            items: itemsForDb,
            total: totals.total,
          }),
        });
        const text = await res.text();
        let data = null;
        try {
          data = JSON.parse(text);
        } catch {
          data = null;
        }
        if (res.ok && data?.quote?.slug) {
          const dbUrl = `${origin}/presupuesto/${data.quote.slug}`;
          setShareUrl(dbUrl);
          setFeedback('Presupuesto guardado en Neon y enlace corto listo.');
          await loadHistory();
          return;
        }
      }

      // Guardado local instantáneo (funciona esta noche aunque Neon no esté conectado todavía)
      const localEntry = {
        ...currentQuoteObj,
        id: `local-${Date.now()}`,
        shareUrl: instantUrl,
        source: 'local',
      };
      const existing = JSON.parse(localStorage.getItem(LOCAL_QUOTES_KEY) || '[]');
      const next = [localEntry, ...(Array.isArray(existing) ? existing : [])].slice(0, 20);
      localStorage.setItem(LOCAL_QUOTES_KEY, JSON.stringify(next));
      setShareUrl(instantUrl);
      setHistory(next);
      setFeedback('¡Presupuesto listo! Podés abrirlo para descargar en PDF o enviarlo por WhatsApp.');
    } catch (err) {
      setErrorMsg(err.message || 'No se pudo generar el presupuesto.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback('Copiá el enlace abriendo la vista previa.');
    }
  };

  const handleDeleteLocalOrDb = async (entry) => {
    if (entry.source === 'neon' && token) {
      await fetch(`/api/quotes?id=${encodeURIComponent(entry.id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      await loadHistory();
    } else {
      const next = history.filter((h) => h.id !== entry.id);
      localStorage.setItem(LOCAL_QUOTES_KEY, JSON.stringify(next));
      setHistory(next);
    }
  };

  const loadFromHistory = (entry) => {
    setQuoteNumber(entry.quoteNumber || makeDefaultQuoteNumber());
    setClientName(entry.clientName || '');
    setClientPhone(entry.clientPhone || '');
    setClientLocation(entry.clientLocation || '');
    setProjectTitle(entry.projectTitle || '');
    setPresentationMode(entry.presentationMode || 'itemized');
    setIntro(entry.intro || '');
    setTotalOverride(Number(entry.totalOverride) || 0);
    setCurrency(entry.currency || 'ARS');
    setValidDays(entry.validDays || 15);
    setEstimatedTime(entry.estimatedTime || '');
    setPaymentTerms(entry.paymentTerms || '');
    setNotes(entry.notes || '');
    setDiscount(entry.discount || 0);
    setItems(Array.isArray(entry.items) && entry.items.length > 0 ? entry.items : [{ name: '', detail: '', qty: 1, unitPrice: 0 }]);
    if (entry.slug) {
      setShareUrl(`${window.location.origin}/presupuesto/${entry.slug}`);
    } else {
      setShareUrl(entry.shareUrl || '');
    }
    setFeedback(`Presupuesto ${entry.quoteNumber} cargado en el editor.`);
  };

  return (
    <div className="space-y-8">
      {/* Plantillas rápidas */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-extrabold text-brand-navy">
              1. Elegí una plantilla rápida (opcional)
            </h2>
            <p className="text-xs text-slate-600">
              Cargá ítems base con un toque y modificá montos o textos según el trabajo.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {QUOTE_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => applyTemplate(tpl)}
                className="rounded-full border border-slate-200 bg-brand-sand px-3.5 py-2 text-xs font-bold text-brand-navy transition hover:border-brand-ocean hover:bg-sky-50"
              >
                {tpl.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editor principal */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 lg:col-span-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Nombre del cliente *
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => {
                  setClientName(e.target.value);
                  setShareUrl('');
                }}
                placeholder="Ej: Juan Pérez"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                WhatsApp del cliente
              </label>
              <input
                type="tel"
                value={clientPhone}
                onChange={(e) => {
                  setClientPhone(e.target.value);
                  setShareUrl('');
                }}
                placeholder="Ej: 11 5555-4444"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Localidad / Dirección
              </label>
              <input
                type="text"
                value={clientLocation}
                onChange={(e) => {
                  setClientLocation(e.target.value);
                  setShareUrl('');
                }}
                placeholder="Ej: Wilde, Avellaneda"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Título del presupuesto *
              </label>
              <input
                type="text"
                value={projectTitle}
                onChange={(e) => {
                  setProjectTitle(e.target.value);
                  setShareUrl('');
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-brand-ocean"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Nº Presup.
              </label>
              <input
                type="text"
                value={quoteNumber}
                onChange={(e) => {
                  setQuoteNumber(e.target.value);
                  setShareUrl('');
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand-ocean"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Moneda
              </label>
              <select
                value={currency}
                onChange={(e) => {
                  setCurrency(e.target.value);
                  setShareUrl('');
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold outline-none focus:border-brand-ocean"
              >
                <option value="ARS">ARS ($)</option>
                <option value="USD">USD (US$)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Validez (días)
              </label>
              <input
                type="number"
                min={1}
                value={validDays}
                onChange={(e) => {
                  setValidDays(Number(e.target.value) || 15);
                  setShareUrl('');
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand-ocean"
              />
            </div>
          </div>

          {/* Selector de enfoque: Propuesta Ejecutiva por Etapas vs Tabla Detallada */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50/60 p-3.5">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                Formato de presentación al cliente
              </div>
              <p className="text-[11px] text-slate-600">
                {presentationMode === 'executive'
                  ? 'Muestra etapas claras de la obra + 1 sola INVERSIÓN TOTAL (sin precios por ítem).'
                  : 'Muestra tabla clásica con cantidad y precio individual por cada ítem.'}
              </p>
            </div>
            <div className="flex rounded-full bg-white p-1 shadow-sm border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  if (presentationMode !== 'executive') {
                    if (!totalOverride && totals.subtotal > 0) setTotalOverride(totals.subtotal);
                    setPresentationMode('executive');
                    setShareUrl('');
                  }
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  presentationMode === 'executive'
                    ? 'bg-brand-navy text-white'
                    : 'text-slate-600 hover:text-brand-navy'
                }`}
              >
                Por etapas (Inversión total)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPresentationMode('itemized');
                  setShareUrl('');
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  presentationMode === 'itemized'
                    ? 'bg-brand-navy text-white'
                    : 'text-slate-600 hover:text-brand-navy'
                }`}
              >
                Tabla por ítem
              </button>
            </div>
          </div>

          {presentationMode === 'executive' && (
            <div className="grid gap-4 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Introducción / Propuesta de valor (aparece arriba de las etapas)
                </label>
                <textarea
                  rows={3}
                  value={intro}
                  onChange={(e) => {
                    setIntro(e.target.value);
                    setShareUrl('');
                  }}
                  placeholder="Explicá brevemente qué solución y tranquilidad va a recibir el cliente..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-ocean">
                  Inversión total ({currency}) *
                </label>
                <input
                  type="number"
                  min={0}
                  value={totalOverride}
                  onChange={(e) => {
                    setTotalOverride(Number(e.target.value) || 0);
                    setShareUrl('');
                  }}
                  placeholder="Ej: 8203000"
                  className="mt-1.5 w-full rounded-xl border-2 border-brand-ocean bg-sky-50/40 px-3.5 py-3 text-lg font-extrabold text-brand-navy outline-none focus:ring-2 focus:ring-sky-200"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  Precio único visible al cliente (se resta el descuento si cargás uno).
                </p>
              </div>
            </div>
          )}

          {/* Ítems o Etapas */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-brand-navy">
                {presentationMode === 'executive'
                  ? 'Etapas de la obra (1 punto por línea en el detalle)'
                  : 'Detalle de ítems y precios'}
              </h3>
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold text-brand-ocean hover:bg-sky-100"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{presentationMode === 'executive' ? 'Agregar etapa' : 'Agregar ítem'}</span>
              </button>
            </div>

            <div className="mt-3 space-y-3">
              {items.map((item, idx) => {
                const lineTotal = (Number(item.qty) || 0) * (Number(item.unitPrice) || 0);
                if (presentationMode === 'executive') {
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 bg-brand-sand p-4"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-xs font-extrabold text-sky-300">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => updateItem(idx, 'name', e.target.value)}
                          placeholder="Nombre de la etapa (ej: Renovación del sistema hidráulico)"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-brand-ocean"
                        />
                        {items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItem(idx)}
                            aria-label="Quitar etapa"
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <textarea
                        rows={4}
                        value={item.detail}
                        onChange={(e) => updateItem(idx, 'detail', e.target.value)}
                        placeholder="Escribí un trabajo o alcance por línea..."
                        className="mt-2.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs leading-relaxed text-slate-700 outline-none focus:border-brand-ocean"
                      />
                      <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                        {item.mediaUrl && (
                          <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
                            {item.mediaType === 'video' || /\.(mp4|webm|mov)(\?|$)/i.test(item.mediaUrl) ? (
                              <video
                                src={item.mediaUrl}
                                muted
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <img
                                src={item.mediaUrl}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            )}
                          </div>
                        )}
                        <div className="grid flex-1 gap-2 sm:grid-cols-12 sm:items-center">
                          <div className="sm:col-span-5">
                            <select
                              value={
                                STAGE_MEDIA_PRESETS.some((p) => p.url === (item.mediaUrl || ''))
                                  ? item.mediaUrl || ''
                                  : '__custom__'
                              }
                              onChange={(e) => {
                                const val = e.target.value;
                                if (val === '__custom__') return;
                                const preset = STAGE_MEDIA_PRESETS.find((p) => p.url === val);
                                updateItem(idx, 'mediaUrl', val);
                                updateItem(idx, 'mediaType', preset?.mediaType || 'image');
                              }}
                              className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-brand-ocean"
                            >
                              {STAGE_MEDIA_PRESETS.map((p) => (
                                <option key={p.label} value={p.url}>
                                  📷 {p.label}
                                </option>
                              ))}
                              {!STAGE_MEDIA_PRESETS.some((p) => p.url === (item.mediaUrl || '')) && (
                                <option value="__custom__">🔗 Foto / video propio</option>
                              )}
                            </select>
                          </div>
                          <div className="sm:col-span-4">
                            <input
                              type="text"
                              value={item.mediaUrl || ''}
                              onChange={(e) => {
                                const url = e.target.value;
                                updateItem(idx, 'mediaUrl', url);
                                if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) {
                                  updateItem(idx, 'mediaType', 'video');
                                } else {
                                  updateItem(idx, 'mediaType', 'image');
                                }
                              }}
                              placeholder="URL foto o video (solo web)"
                              className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 outline-none focus:border-brand-ocean"
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <label className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-bold text-brand-ocean hover:bg-sky-100">
                              <span>{uploadingIdx === idx ? 'Subiendo...' : '⬆️ Subir foto'}</span>
                              <input
                                type="file"
                                accept="image/*,video/*"
                                disabled={uploadingIdx !== null}
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  e.target.value = '';
                                  if (f) handleStageMediaUpload(idx, f);
                                }}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-brand-sand p-3.5"
                  >
                    <div className="grid gap-3 sm:grid-cols-12 sm:items-center">
                      <div className="sm:col-span-5">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => updateItem(idx, 'name', e.target.value)}
                          placeholder="Concepto / Trabajo"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold outline-none focus:border-brand-ocean"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="number"
                          min={1}
                          value={item.qty}
                          onChange={(e) => updateItem(idx, 'qty', e.target.value)}
                          placeholder="Cant."
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-ocean"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <input
                          type="number"
                          min={0}
                          value={item.unitPrice}
                          onChange={(e) => updateItem(idx, 'unitPrice', e.target.value)}
                          placeholder="Precio unitario"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-brand-ocean"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 sm:col-span-2 sm:justify-end">
                        <span className="text-xs font-extrabold text-brand-navy">
                          {formatMoney(lineTotal, currency)}
                        </span>
                        {items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItem(idx)}
                            aria-label="Quitar ítem"
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <input
                      type="text"
                      value={item.detail}
                      onChange={(e) => updateItem(idx, 'detail', e.target.value)}
                      placeholder="Detalle / materiales incluidos (opcional)"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 outline-none focus:border-brand-ocean"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Plazo estimado de obra
              </label>
              <input
                type="text"
                value={estimatedTime}
                onChange={(e) => {
                  setEstimatedTime(e.target.value);
                  setShareUrl('');
                }}
                placeholder="Ej: 15 a 20 días hábiles"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Descuento ({currency})
              </label>
              <input
                type="number"
                min={0}
                value={discount}
                onChange={(e) => {
                  setDiscount(Number(e.target.value) || 0);
                  setShareUrl('');
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Forma de pago
            </label>
            <input
              type="text"
              value={paymentTerms}
              onChange={(e) => {
                setPaymentTerms(e.target.value);
                setShareUrl('');
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Notas, garantía y aclaraciones
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setShareUrl('');
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-ocean"
            />
          </div>
        </div>

        {/* Resumen y envío instantáneo */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-3xl bg-water-gradient p-6 text-white shadow-water">
            <div className="flex items-center justify-between text-xs text-sky-200">
              <span className="font-bold uppercase tracking-wider">Resumen</span>
              <span>{quoteNumber}</span>
            </div>

            <div className="mt-4 space-y-2 border-b border-white/15 pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-sky-100/80">Subtotal</span>
                <span className="font-semibold">{formatMoney(totals.subtotal, currency)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-emerald-300">
                  <span>Descuento</span>
                  <span>- {formatMoney(totals.discount, currency)}</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-200">
                Total final
              </span>
              <span className="font-display text-3xl font-extrabold">
                {formatMoney(totals.total, currency)}
              </span>
            </div>

            {errorMsg && (
              <div className="mt-4 rounded-xl bg-rose-500/20 px-3.5 py-2.5 text-xs font-semibold text-rose-100">
                {errorMsg}
              </div>
            )}

            {feedback && (
              <div className="mt-4 rounded-xl bg-emerald-500/20 px-3.5 py-2.5 text-xs font-semibold text-emerald-100">
                {feedback}
              </div>
            )}

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleSaveAndBuildLink}
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-sky-400 px-4 py-3.5 text-sm font-extrabold text-brand-deep shadow transition hover:bg-sky-300 disabled:opacity-60"
              >
                <FileText className="h-4 w-4" />
                <span>{saving ? 'Generando...' : 'Generar presupuesto'}</span>
              </button>

              <button
                type="button"
                onClick={() => downloadQuotePdf(currentQuoteObj)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3.5 text-sm font-extrabold text-brand-navy shadow transition hover:bg-sky-50"
              >
                <Download className="h-4 w-4 text-brand-ocean" />
                <span>Descargar archivo PDF</span>
              </button>

              <a
                href={activeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Ver enlace web del cliente</span>
              </a>

              <a
                href={buildQuoteWhatsAppUrl(currentQuoteObj, activeLink)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enviar por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 px-4 py-2.5 text-xs font-bold text-sky-100 transition hover:bg-white/10"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? '¡Enlace copiado!' : 'Copiar enlace para mandar'}</span>
              </button>
            </div>
          </div>

          {/* Historial rápido */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-brand-navy">
              Últimos presupuestos ({history.length})
            </h3>
            {history.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Todavía no generaste ninguno. Al tocar “Generar presupuesto” queda guardado acá.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {history.slice(0, 8).map((entry) => {
                  const t = calcQuoteTotals(entry.items, entry.discount, entry.totalOverride);
                  const url = entry.slug
                    ? `${window.location.origin}/presupuesto/${entry.slug}`
                    : entry.shareUrl || `${window.location.origin}/presupuesto?d=${encodeQuotePayload(entry)}`;
                  return (
                    <div
                      key={entry.id}
                      className="rounded-2xl border border-slate-200 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold text-brand-navy">
                        <span>{entry.clientName}</span>
                        <span>{formatMoney(t.total, entry.currency)}</span>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500">
                        {entry.quoteNumber} · {entry.projectTitle}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => loadFromHistory(entry)}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 font-bold text-slate-700 hover:bg-sky-50 hover:text-brand-ocean"
                        >
                          Editar
                        </button>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg bg-sky-50 px-2.5 py-1 font-bold text-brand-ocean hover:bg-sky-100"
                        >
                          Ver PDF
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteLocalOrDb(entry)}
                          className="ml-auto rounded-lg px-2 py-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          Borrar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
