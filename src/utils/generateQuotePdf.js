import { jsPDF } from 'jspdf';
import { BRAND } from '../config/brand';
import { calcQuoteTotals, formatMoney } from './quoteUtils';

export function downloadQuotePdf(quote) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = 210;
  const margin = 15;
  const contentW = pageW - margin * 2;
  const { subtotal, discount, total } = calcQuoteTotals(
    quote.items || [],
    quote.discount,
    quote.totalOverride
  );
  const isExecutive = quote.presentationMode === 'executive';

  const createdDate = quote.createdAt
    ? new Date(quote.createdAt).toLocaleDateString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('es-AR');

  // Encabezado azul marino
  doc.setFillColor(11, 36, 71);
  doc.rect(0, 0, pageW, 38, 'F');

  // Emblema circular PW
  doc.setFillColor(22, 82, 153);
  doc.setDrawColor(56, 189, 248);
  doc.setLineWidth(0.9);
  doc.circle(26, 19, 10, 'FD');

  doc.setTextColor(255, 255, 255);
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.text('PW', 26, 20.5, { align: 'center' });

  // Marca izquierda
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('PISCINAS WILDE', 40, 17);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(186, 230, 253);
  doc.text('Construccion, remodelacion y mantenimiento de piscinas', 40, 23);
  doc.text(`WhatsApp: ${BRAND.whatsappDisplay}  ·  ${BRAND.location}`, 40, 28.5);

  // Datos presupuesto derecha
  doc.setTextColor(56, 189, 248);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('PRESUPUESTO OFICIAL', pageW - margin, 13, { align: 'right' });

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.text(String(quote.quoteNumber || 'PW-2026'), pageW - margin, 20, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(224, 242, 254);
  doc.text(
    `Fecha: ${createdDate}  ·  Validez: ${quote.validDays || 15} dias`,
    pageW - margin,
    27,
    { align: 'right' }
  );

  let y = 46;

  // Caja Cliente y Proyecto
  const projectLines = doc.splitTextToSize(String(quote.projectTitle || ''), contentW / 2 - 10);
  const infoBoxH = Math.max(28, 16 + projectLines.length * 4.5);

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.35);
  doc.roundedRect(margin, y, contentW, infoBoxH, 3, 3, 'FD');

  // Columna izquierda: Cliente
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('PREPARADO PARA', margin + 5, y + 7);

  doc.setFontSize(12);
  doc.setTextColor(11, 36, 71);
  doc.text(String(quote.clientName || 'Cliente'), margin + 5, y + 13.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  let clientY = y + 19;
  if (quote.clientLocation) {
    doc.text(String(quote.clientLocation), margin + 5, clientY);
    clientY += 4.8;
  }
  if (quote.clientPhone) {
    doc.text(`Tel: ${quote.clientPhone}`, margin + 5, clientY);
  }

  // Columna derecha: Proyecto
  const midX = margin + contentW / 2 + 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('PROYECTO / ALCANCE', midX, y + 7);

  doc.setFontSize(10);
  doc.setTextColor(11, 36, 71);
  doc.text(projectLines, midX, y + 13.5);

  if (quote.estimatedTime) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(2, 132, 199);
    doc.text(
      `Plazo estimado: ${quote.estimatedTime}`,
      midX,
      y + 13.5 + projectLines.length * 4.5 + 2
    );
  }

  y += infoBoxH + 8;

  // Introducción ejecutiva (si existe)
  if (quote.intro) {
    const introLines = doc.splitTextToSize(String(quote.intro), contentW - 8);
    const introH = 8 + introLines.length * 4.4;
    if (y + introH > 270) {
      doc.addPage();
      y = 18;
    }
    doc.setFillColor(240, 249, 255);
    doc.setDrawColor(186, 230, 253);
    doc.roundedRect(margin, y, contentW, introH, 2.5, 2.5, 'FD');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    doc.text(introLines, margin + 4, y + 6);
    y += introH + 6;
  }

  const items = Array.isArray(quote.items) ? quote.items : [];

  if (isExecutive) {
    // MODO PROPUESTA EJECUTIVA POR ETAPAS (sin precios individuales por ítem)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(2, 132, 199);
    doc.text('ETAPAS DE LA OBRA', margin, y + 3);
    y += 7;

    items.forEach((item, idx) => {
      const bullets = String(item.detail || '')
        .split(/\r?\n/)
        .map((l) => l.replace(/^[-•*]\s*/, '').trim())
        .filter(Boolean);

      const wrappedBullets = bullets.map((b) => doc.splitTextToSize(`•  ${b}`, contentW - 14));
      const bulletsLinesCount = wrappedBullets.reduce((acc, lines) => acc + lines.length, 0);
      const boxH = 11 + bulletsLinesCount * 4.3 + (bullets.length > 0 ? 3 : 0);

      if (y + boxH > 268) {
        doc.addPage();
        y = 18;
      }

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.3);
      doc.roundedRect(margin, y, contentW, boxH, 2.5, 2.5, 'FD');

      // Número de etapa
      doc.setFillColor(11, 36, 71);
      doc.roundedRect(margin + 4, y + 3.2, 6.5, 6.5, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(255, 255, 255);
      doc.text(String(idx + 1), margin + 7.25, y + 7.7, { align: 'center' });

      // Título de etapa
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(11, 36, 71);
      doc.text(String(item.name || `Etapa ${idx + 1}`), margin + 13, y + 7.8);

      // Puntos de la etapa
      let by = y + 13;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(51, 65, 85);
      wrappedBullets.forEach((lines) => {
        doc.text(lines, margin + 8, by);
        by += lines.length * 4.3;
      });

      y += boxH + 3.5;
    });

    y += 3;
    if (y + 28 > 275) {
      doc.addPage();
      y = 20;
    }

    // Bloque destacado INVERSIÓN TOTAL
    const invH = discount > 0 ? 25 : 20;
    doc.setFillColor(11, 36, 71);
    doc.roundedRect(margin, y, contentW, invH, 3, 3, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(125, 211, 252);
    doc.text('INVERSION TOTAL', margin + 6, y + 7.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(224, 242, 254);
    if (discount > 0) {
      doc.text(
        `Lista: ${formatMoney(subtotal, quote.currency)}  ·  Bonificacion: - ${formatMoney(discount, quote.currency)}`,
        margin + 6,
        y + 13.5
      );
      doc.text(
        'Incluye ejecucion integral y puesta en funcionamiento segun alcance detallado.',
        margin + 6,
        y + 19
      );
    } else {
      doc.text(
        'Incluye ejecucion integral y puesta en funcionamiento segun alcance detallado.',
        margin + 6,
        y + 14
      );
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(255, 255, 255);
    doc.text(formatMoney(total, quote.currency), pageW - margin - 6, y + invH / 2 + 2.5, {
      align: 'right',
    });

    y += invH + 7;
  } else {
    // MODO TABLA DETALLADA CLÁSICA
    const drawTableHeader = (topY) => {
      doc.setFillColor(241, 245, 249);
      doc.rect(margin, topY, contentW, 8.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.text('DESCRIPCION', margin + 4, topY + 5.7);
      doc.text('CANT.', margin + 114, topY + 5.7, { align: 'center' });
      doc.text('UNITARIO', margin + 146, topY + 5.7, { align: 'right' });
      doc.text('SUBTOTAL', pageW - margin - 4, topY + 5.7, { align: 'right' });
    };

    drawTableHeader(y);
    y += 11;

    items.forEach((item) => {
      const nameLines = doc.splitTextToSize(String(item.name || 'Item'), 96);
      const detailLines = item.detail
        ? doc.splitTextToSize(String(item.detail), 96)
        : [];
      const rowH = Math.max(11, nameLines.length * 4.6 + detailLines.length * 4 + 4.5);

      if (y + rowH > 265) {
        doc.addPage();
        y = 18;
        drawTableHeader(y);
        y += 11;
      }

      const qty = Number(item.qty) || 0;
      const unitPrice = Number(item.unitPrice) || 0;
      const rowTotal = qty * unitPrice;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(11, 36, 71);
      doc.text(nameLines, margin + 4, y + 3);

      if (detailLines.length > 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(100, 116, 139);
        doc.text(detailLines, margin + 4, y + 3 + nameLines.length * 4.6);
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(String(qty), margin + 114, y + 3.5, { align: 'center' });
      doc.text(formatMoney(unitPrice, quote.currency), margin + 146, y + 3.5, { align: 'right' });

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(11, 36, 71);
      doc.text(formatMoney(rowTotal, quote.currency), pageW - margin - 4, y + 3.5, {
        align: 'right',
      });

      y += rowH;
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.25);
      doc.line(margin, y - 1, pageW - margin, y - 1);
    });

    y += 5;
    if (y + 32 > 275) {
      doc.addPage();
      y = 20;
    }

    // Caja Totales
    const totalsW = 76;
    const totalsX = pageW - margin - totalsW;
    const totalsH = discount > 0 ? 29 : 22;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(totalsX, y, totalsW, totalsH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text('Subtotal:', totalsX + 4, y + 6.5);
    doc.text(formatMoney(subtotal, quote.currency), pageW - margin - 4, y + 6.5, {
      align: 'right',
    });

    let totalLineY = y + 15.5;
    if (discount > 0) {
      doc.setTextColor(4, 120, 87);
      doc.text('Descuento:', totalsX + 4, y + 12.5);
      doc.text(`- ${formatMoney(discount, quote.currency)}`, pageW - margin - 4, y + 12.5, {
        align: 'right',
      });
      totalLineY = y + 22.5;
    }

    doc.setFillColor(11, 36, 71);
    doc.roundedRect(totalsX, totalLineY - 5.5, totalsW, 9.5, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(255, 255, 255);
    doc.text('TOTAL', totalsX + 4, totalLineY + 0.8);
    doc.text(formatMoney(total, quote.currency), pageW - margin - 4, totalLineY + 0.8, {
      align: 'right',
    });

    y += totalsH + 10;
  }

  // Forma de pago y notas
  const drawNoteBlock = (heading, text) => {
    if (!text) return;
    const lines = doc.splitTextToSize(String(text), contentW - 10);
    const boxH = 11 + lines.length * 4.4;
    if (y + boxH > 275) {
      doc.addPage();
      y = 20;
    }
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, y, contentW, boxH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(2, 132, 199);
    doc.text(heading.toUpperCase(), margin + 5, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    doc.text(lines, margin + 5, y + 11);

    y += boxH + 4;
  };

  drawNoteBlock('Forma de pago', quote.paymentTerms);
  drawNoteBlock('Alcance y garantia', quote.notes);

  // Pie de página
  const pageCount = doc.getNumberOfPages();
  for (let p = 1; p <= pageCount; p += 1) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, 283, pageW - margin, 283);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `${BRAND.name}  ·  ${BRAND.location}  ·  WhatsApp: ${BRAND.whatsappDisplay}  ·  ${BRAND.email}`,
      margin,
      288
    );
    doc.text(`Pag. ${p}/${pageCount}`, pageW - margin, 288, { align: 'right' });
  }

  const cleanClient = String(quote.clientName || 'Cliente')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const cleanNum = String(quote.quoteNumber || 'PW').replace(/[^a-zA-Z0-9-]+/g, '-');
  doc.save(`Presupuesto-${cleanNum}-${cleanClient || 'Cliente'}.pdf`);
}
