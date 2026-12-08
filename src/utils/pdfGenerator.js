import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Draws the PharmaBridge Global corporate header, vector emblem, and footer on the jsPDF document.
 */
function drawCorporateHeader(doc, docTitle, referenceId) {
  const pageWidth = doc.internal.pageSize.getWidth();

  // Deep Navy Header Background
  doc.setFillColor(15, 23, 42); // #0F172A
  doc.rect(0, 0, pageWidth, 34, 'F');

  // Vibrant Cyan Accent Strip
  doc.setFillColor(0, 168, 204); // #00A8CC
  doc.rect(0, 34, pageWidth, 2.2, 'F');

  // Vector Medical Cross Emblem (Left)
  doc.setFillColor(0, 168, 204);
  doc.roundedRect(16, 8, 5.5, 16, 2.2, 2.2, 'F');
  doc.roundedRect(10.75, 13.25, 16, 5.5, 2.2, 2.2, 'F');

  // Brand Wordmark
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(0, 194, 232); // Cyan
  doc.text('PharmaBridge', 31, 16.5);

  const pbWidth = doc.getTextWidth('PharmaBridge');
  doc.setTextColor(255, 255, 255); // White
  doc.text(' Global', 31 + pbWidth, 16.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184); // Slate-400
  doc.text('PHARMACEUTICALS, APIs & HOSPITAL SUPPLIES EXPORTER', 31, 22.5);

  // Right Side Document Type & Reference
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(255, 255, 255);
  doc.text(docTitle, pageWidth - 14, 14, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(56, 189, 248); // Sky-400
  doc.text(`Ref: ${referenceId}`, pageWidth - 14, 20, { align: 'right' });

  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  const dateStr = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  doc.text(`Issued: ${dateStr}`, pageWidth - 14, 25.5, { align: 'right' });
}

function drawCorporateFooter(doc) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Accreditation Bar
  doc.setFillColor(241, 245, 249); // Slate-100
  doc.rect(14, pageHeight - 28, pageWidth - 28, 11, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.rect(14, pageHeight - 28, pageWidth - 28, 11, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);
  doc.text(
    'ACCREDITATIONS:  WHO-GMP  |  ISO 13485:2016  |  EU MDR 2017/745  |  eCTD MODULES 1-5  |  PHARMEXCIL & DGFT REGISTERED',
    pageWidth / 2,
    pageHeight - 21.2,
    { align: 'center' }
  );

  // Bottom Disclaimer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text(
    'PharmaBridge Global Ltd.  •  International Trade Tower, BKC, Mumbai 400051, India  •  Tel/WhatsApp: +91 9213620741  •  ukanijeel21@gmail.com',
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  );
}

/**
 * Generates an official corporate PDF for a Request for Quotation (RFQ).
 */
export function generateRFQPdf({
  referenceId,
  formData,
  rfqItems,
  itemQuantities
}) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  drawCorporateHeader(doc, 'REQUEST FOR QUOTATION', referenceId);

  // Two-column Buyer / Exporter Box
  const startY = 44;
  const colWidth = (pageWidth - 34) / 2;

  // Buyer Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, startY, colWidth, 36, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(0, 168, 204);
  doc.text('FROM (BUYER / INSTITUTION)', 18, startY + 6.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(formData.companyName || 'Institutional Buyer', 18, startY + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`Attn: ${formData.fullName || 'Procurement Desk'}`, 18, startY + 18.5);
  doc.text(`Email: ${formData.workEmail || '-'}`, 18, startY + 23.5);
  doc.text(`Phone: ${formData.dialCode || ''} ${formData.phone || '-'}`, 18, startY + 28.5);
  doc.text(`Country: ${formData.country || '-'}`, 18, startY + 33.5);

  // Exporter Box
  const rightX = 14 + colWidth + 6;
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(rightX, startY, colWidth, 36, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(0, 168, 204);
  doc.text('TO (INTERNATIONAL EXPORT DESK)', rightX + 4, startY + 6.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('PharmaBridge Global Ltd.', rightX + 4, startY + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text('International Trade Tower, BKC', rightX + 4, startY + 18.5);
  doc.text('Mumbai 400051, Maharashtra, India', rightX + 4, startY + 23.5);
  doc.text('WhatsApp / Tel: +91 9213620741', rightX + 4, startY + 28.5);
  doc.text('Email: ukanijeel21@gmail.com', rightX + 4, startY + 33.5);

  // Commercial Terms Strip
  const termsY = startY + 42;
  doc.setFillColor(240, 249, 255); // Sky-50
  doc.setDrawColor(186, 230, 253); // Sky-200
  doc.roundedRect(14, termsY, pageWidth - 28, 14, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(3, 105, 161);
  doc.text(`INCOTERM (ICC 2020): ${formData.incoterm || 'FOB'}`, 18, termsY + 8.5);
  doc.text(`EST. ANNUAL VOLUME: ${formData.estimatedQuantity || 'As specified'}`, 82, termsY + 8.5);
  doc.text(`TIMELINE: ${formData.developmentTimeline || 'Immediate / Standard'}`, 148, termsY + 8.5);

  // Itemized Product Table
  const tableRows = rfqItems.length > 0
    ? rfqItems.map((item, idx) => [
        String(idx + 1),
        `${item.name}\n${item.subtitle || ''}`.trim(),
        item.grade || item.compliance || item.regulatoryStatus || 'WHO-GMP / CE Standard',
        itemQuantities[item.id] || item.moq || 'Standard MOQ'
      ])
    : [
        [
          '1',
          'General Pharmaceutical / API / Medical Supply Quotation',
          'WHO-GMP / ISO 13485 / CE MDR',
          formData.estimatedQuantity || 'As per requirement'
        ]
      ];

  autoTable(doc, {
    startY: termsY + 20,
    head: [['#', 'Product / API / Medical Supply Specification', 'Regulatory & Grade', 'Requested Qty / MOQ']],
    body: tableRows,
    theme: 'grid',
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
      cellPadding: 3.5
    },
    bodyStyles: {
      fontSize: 8.5,
      textColor: [30, 41, 59],
      cellPadding: 3.5
    },
    columnStyles: {
      0: { cellWidth: 10, halign: 'center' },
      1: { cellWidth: 85 },
      2: { cellWidth: 48 },
      3: { cellWidth: 39, fontStyle: 'bold' }
    },
    margin: { left: 14, right: 14 }
  });

  // Technical & Packaging Notes Section
  const afterTableY = (doc.lastAutoTable?.finalY || termsY + 50) + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Technical, Packaging & Documentation Requirements:', 14, afterTableY);

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, afterTableY + 3, pageWidth - 28, 28, 2, 2, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  const notesLines = doc.splitTextToSize(
    formData.notes || 'Standard export packaging with Batch COA and eCTD/regulatory dossier.',
    pageWidth - 36
  );
  doc.text(notesLines.slice(0, 5), 18, afterTableY + 9);

  drawCorporateFooter(doc);

  const filename = `PharmaBridge_Quotation_${referenceId}.pdf`;
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });

  return { doc, blob, file, filename };
}

/**
 * Generates an official corporate PDF for a General Healthcare Supply Enquiry.
 */
export function generateEnquiryPdf({ referenceId, formData }) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  drawCorporateHeader(doc, 'OFFICIAL TRADE ENQUIRY', referenceId);

  const startY = 44;
  const colWidth = (pageWidth - 34) / 2;

  // Sender Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, startY, colWidth, 34, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(0, 168, 204);
  doc.text('FROM (ENQUIRY SENDER)', 18, startY + 6.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(formData.companyName || 'Healthcare Partner', 18, startY + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`Name: ${formData.firstName || ''} ${formData.lastName || ''}`.trim(), 18, startY + 18.5);
  doc.text(`Email: ${formData.email || '-'}`, 18, startY + 23.5);
  doc.text(`Phone: ${formData.dialCode || ''} ${formData.phone || '-'}`, 18, startY + 28.5);

  // Exporter Box
  const rightX = 14 + colWidth + 6;
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(rightX, startY, colWidth, 34, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(0, 168, 204);
  doc.text('TO (HEALTHCARE SUPPLY TEAM)', rightX + 4, startY + 6.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('PharmaBridge Global Ltd.', rightX + 4, startY + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text('International Trade Tower, BKC', rightX + 4, startY + 18.5);
  doc.text('WhatsApp / Tel: +91 9213620741', rightX + 4, startY + 23.5);
  doc.text('Email: ukanijeel21@gmail.com', rightX + 4, startY + 28.5);

  // Subject Bar
  const subjY = startY + 42;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(186, 230, 253);
  doc.roundedRect(14, subjY, pageWidth - 28, 12, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(3, 105, 161);
  doc.text(`SUBJECT: ${formData.subject || 'Healthcare Supply Enquiry'}`, 18, subjY + 7.5);

  // Message Box
  const msgY = subjY + 18;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Enquiry Message & Requirements:', 14, msgY);

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, msgY + 3, pageWidth - 28, 65, 2, 2, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  const msgLines = doc.splitTextToSize(formData.message || '-', pageWidth - 36);
  doc.text(msgLines.slice(0, 14), 18, msgY + 10);

  drawCorporateFooter(doc);

  const filename = `PharmaBridge_Enquiry_${referenceId}.pdf`;
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });

  return { doc, blob, file, filename };
}

/**
 * Generates a corporate Master Product Catalog Brochure PDF.
 */
export function generateCatalogPdf(productsList) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const ref = 'CAT-' + new Date().getFullYear();

  drawCorporateHeader(doc, 'EXPORT PRODUCT CATALOG', ref);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('Certified Pharmaceutical Formulations, APIs & Medical Disposables', 14, 44);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    'All consignments are supplied from WHO-GMP, ISO 13485 & EU MDR compliant facilities with Batch COA and eCTD dossier support.',
    14,
    49.5
  );

  const categoryLabels = {
    apis: 'API Solutions',
    wound_care: 'Wound-Care',
    disposables: 'Hospital Disposables',
    syringes: 'Syringes & Consumables',
    devices: 'Surgical & Medical Devices',
    formulations: 'Finished Formulations',
    contract_mfg: 'Contract Manufacturing'
  };

  const rows = productsList.map((p, idx) => [
    String(idx + 1),
    categoryLabels[p.category] || p.category,
    `${p.name}\n${p.subtitle || ''}`.trim(),
    p.grade || p.compliance || p.regulatoryStatus || 'WHO-GMP / CE',
    p.moq || p.minimumBatch || 'On Request'
  ]);

  autoTable(doc, {
    startY: 54,
    head: [['#', 'Category', 'Product Name & Specification', 'Standards / Grade', 'Standard MOQ']],
    body: rows,
    theme: 'grid',
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      cellPadding: 3
    },
    bodyStyles: {
      fontSize: 7.5,
      textColor: [30, 41, 59],
      cellPadding: 2.5
    },
    columnStyles: {
      0: { cellWidth: 8, halign: 'center' },
      1: { cellWidth: 28, fontStyle: 'bold' },
      2: { cellWidth: 74 },
      3: { cellWidth: 42 },
      4: { cellWidth: 30 }
    },
    margin: { left: 14, right: 14, bottom: 32 },
    didDrawPage: () => {
      drawCorporateFooter(doc);
    }
  });

  const filename = `PharmaBridge_Global_Product_Catalog_${new Date().getFullYear()}.pdf`;
  doc.save(filename);
  return filename;
}
