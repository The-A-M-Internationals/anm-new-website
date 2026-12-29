// Draws the plan as PDF or Word, in the layout of the A&M chatbot prototype
const NAVY = '#050E30';
const GOLD = '#D6A444';
const INK = '#2B3145';
const MUTED = '#5D6479';
const LINE = '#D9DDE6';
const TINT = '#F4F6F9';
const LOGO = '/chatbot/am-logo.png';
const LOGO_W = 157;
const LOGO_H = 49;
const WIDTH = 482; // text width in points on A4
const FOOTER = 'The A&M Internationals';

// One description of the document, shared by both formats
function blocks(p) {
  const table = (head, widths, rows, boldFirst = true) => ({ type: 'table', head, widths, rows, boldFirst });
  return [
    { type: 'title', text: `A first plan for your ${p.topic}` },
    { type: 'para', text: p.intro },
    { type: 'heading', text: 'What you told us' },
    table(['Today', 'What it usually causes'], [0.42, 0.58],
      p.told_us.map(t => [[{ text: t.highlight, bold: true }, { text: t.rest ? ` ${t.rest}` : '' }], t.causes]), false),
    { type: 'heading', text: 'What we would set up' },
    table(['Oracle product', 'What it does for you', 'When'], [0.3, 0.49, 0.21], p.setup.map(s => [s.product, s.does, s.when])),
    { type: 'para', text: p.setup_note },
    { type: 'heading', text: 'How your data would move' },
    { type: 'flow', steps: p.flow },
    { type: 'para', text: p.flow_note },
    { type: 'heading', text: 'A small example with your kind of data' },
    ...p.examples.flatMap(e => [
      { type: 'para', lead: e.title, text: e.text },
      table(e.columns, e.columns.map(() => 1 / e.columns.length), e.rows.map(r => e.columns.map((_, i) => r[i] ?? '')), false),
    ]),
    { type: 'para', text: 'The names and figures in this example are illustrative.', small: true },
    { type: 'heading', text: 'How the work would start' },
    table(['Stage', 'What we do', 'What you get'], [0.24, 0.45, 0.31], [
      ['Understand', p.understand.do, p.understand.get],
      ['Design', p.design.do, p.design.get],
      ['Build, test and go live', 'We plan this with you after the first call', 'Covered on the call'],
    ]),
    { type: 'heading', text: 'What we would need from you' },
    { type: 'bullets', items: p.need },
    { type: 'heading', text: 'What we would cover on the call' },
    { type: 'para', text: 'This document is the first half of the plan. The other half depends on your details:' },
    { type: 'bullets', items: p.call_topics },
    { type: 'cta', email: p.contact.email, phone: p.contact.phone },
  ];
}

const CTA_TITLE = 'Let\u2019s go through the rest together';
const CTA_NOTE = 'This plan is based only on what you shared in the chat. We would confirm it with you before any work begins.';
const runs = cell => (Array.isArray(cell) ? cell : [{ text: cell }]);

async function loadLogo() {
  try {
    const res = await fetch(LOGO);
    return res.ok ? new Uint8Array(await res.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

// The built-in PDF fonts have no rupee sign or arrows
const plain = s => String(s).replace(/\u20b9\s*/g, 'INR ').replace(/\u2192/g, '->').replace(/\u2265/g, '>=').replace(/\u2264/g, '<=');
const forPdf = v => typeof v === 'string' ? plain(v)
  : Array.isArray(v) ? v.map(forPdf)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, forPdf(x)])) : v;

export async function buildPdf(plan) {
  const [{ jsPDF }, { default: autoTable }, logo] = await Promise.all([import('jspdf'), import('jspdf-autotable'), loadLogo()]);
  const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
  const X = 57;
  const BOTTOM = 800;
  let y = 41;
  if (logo) pdf.addImage(logo, 'PNG', X, y, LOGO_W, LOGO_H);
  y += LOGO_H + 24;

  const font = (size, style = 'normal', color = INK, family = 'helvetica') =>
    pdf.setFont(family, style).setFontSize(size).setTextColor(color);
  const room = h => { if (y + h > BOTTOM) { pdf.addPage(); y = 50; } };

  // Writes words one by one so bold and plain text can share a line
  const flowText = (parts, size, x, width, lineHeight = size * 1.45) => {
    let cx = x;
    room(lineHeight);
    for (const part of parts) {
      for (const word of part.text.split(/(\s+)/).filter(Boolean)) {
        font(size, part.bold ? 'bold' : 'normal', part.color || INK);
        const w = pdf.getStringUnitWidth(word, { doKerning: false }) * size;
        if (cx + w > x + width && word.trim()) { cx = x; y += lineHeight; room(lineHeight); }
        if (word.trim()) pdf.text(word, cx, y + size);
        if (cx > x || word.trim()) cx += w;
      }
    }
    y += lineHeight;
  };

  const table = options => {
    autoTable(pdf, {
      startY: y,
      margin: { left: X, right: X, top: 50, bottom: 52 },
      tableWidth: WIDTH,
      theme: 'plain',
      rowPageBreak: 'avoid',
      styles: { font: 'helvetica', fontSize: 9, textColor: INK, cellPadding: 6, lineColor: LINE, valign: 'middle' },
      headStyles: { fillColor: NAVY, textColor: '#FFFFFF', fontStyle: 'bold' },
      bodyStyles: { lineWidth: { bottom: 0.7 } },
      ...options,
    });
    y = pdf.lastAutoTable.finalY + 10;
  };

  for (const b of blocks(forPdf(plan))) {
    if (b.type === 'title') {
      font(20, 'normal', NAVY, 'times');
      for (const row of pdf.splitTextToSize(b.text, WIDTH)) { pdf.text(row, X, y + 16); y += 25; }
      y += 4;
    } else if (b.type === 'heading') {
      room(110); // keep a heading with what follows it
      y += 8;
      font(14, 'normal', NAVY, 'times');
      pdf.text(b.text, X, y + 11);
      y += 21;
    } else if (b.type === 'para') {
      const parts = [...(b.lead ? [{ text: `${b.lead} `, bold: true, color: NAVY }] : []), { text: b.text, color: b.small ? MUTED : INK }];
      flowText(parts, b.small ? 8 : 9.5, X, WIDTH);
      y += 6;
    } else if (b.type === 'bullets') {
      for (const item of b.items) {
        room(15);
        pdf.setFillColor(GOLD).circle(X + 6, y + 6, 1.7, 'F');
        flowText([{ text: item }], 9.5, X + 17, WIDTH - 17);
      }
      y += 6;
    } else if (b.type === 'table') {
      const widths = Object.fromEntries(b.widths.map((w, i) => [i, { cellWidth: w * WIDTH, ...(b.boldFirst && i === 0 && { fontStyle: 'bold', textColor: NAVY }) }]));
      table({
        head: [b.head],
        body: b.rows.map(r => r.map(c => runs(c).map(x => x.text).join(''))),
        columnStyles: widths,
        // Redraw cells that have a bold start, word by word
        willDrawCell: d => {
          const cell = d.section === 'body' && b.rows[d.row.index]?.[d.column.index];
          if (Array.isArray(cell)) d.cell.text = d.cell.text.map(() => '');
        },
        didDrawCell: d => {
          const cell = d.section === 'body' && b.rows[d.row.index]?.[d.column.index];
          if (!Array.isArray(cell)) return;
          let left = cell[0].text.length;
          const lines = pdf.splitTextToSize(cell.map(x => x.text).join(''), d.cell.width - 14);
          let ty = d.cell.y + d.cell.height / 2 - (lines.length * 10.35) / 2 + 8;
          for (const line of lines) {
            const head = line.slice(0, Math.max(left, 0));
            font(9, 'bold', NAVY);
            pdf.text(head, d.cell.x + 6, ty);
            const w = pdf.getTextWidth(head);
            font(9);
            pdf.text(line.slice(head.length), d.cell.x + 6 + w, ty);
            left -= line.length + 1;
            ty += 10.35;
          }
        },
      });
    } else if (b.type === 'flow') {
      room(90);
      table({
        head: [b.steps.map(s => s.step)],
        body: [b.steps.map(s => s.detail)],
        styles: { font: 'helvetica', fontSize: 8.5, textColor: INK, cellPadding: 6, lineColor: '#FFFFFF', lineWidth: { right: 2.5 }, valign: 'top' },
        bodyStyles: { fillColor: TINT },
        columnStyles: Object.fromEntries(b.steps.map((_, i) => [i, { cellWidth: WIDTH / b.steps.length }])),
        didDrawCell: d => {
          if (d.section !== 'head' || d.column.index === b.steps.length - 1) return;
          const ax = d.cell.x + d.cell.width - 16;
          const ay = d.cell.y + d.cell.height / 2;
          pdf.setDrawColor('#FFFFFF').setLineWidth(1);
          pdf.line(ax, ay, ax + 9, ay).line(ax + 6, ay - 3, ax + 9, ay).line(ax + 6, ay + 3, ax + 9, ay);
        },
      });
    } else {
      room(72);
      y += 2;
      pdf.setFillColor(NAVY).rect(X, y, WIDTH, 68, 'F');
      font(14, 'normal', '#FFFFFF', 'times');
      pdf.text(CTA_TITLE, X + 15, y + 21);
      let cx = X + 15;
      const parts = [['Email ', false], [b.email, true], [' or call ', false], [b.phone, true], [' to book a call with our Oracle EPM team.', false]];
      for (const [t, strong] of parts) {
        font(9.5, strong ? 'bold' : 'normal', strong ? GOLD : '#FFFFFF');
        pdf.text(t, cx, y + 39);
        cx += pdf.getTextWidth(t);
      }
      font(7.5, 'normal', LINE);
      pdf.text(CTA_NOTE, X + 15, y + 56);
      y += 68;
    }
  }

  const pages = pdf.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    pdf.setPage(i);
    font(7.5, 'normal', MUTED);
    pdf.text(`${FOOTER}  |  ${i}`, X + WIDTH, 815, { align: 'right' });
  }
  return pdf;
}

export async function buildDocx(plan) {
  const [d, logo] = await Promise.all([import('docx'), loadLogo()]);
  const tw = points => Math.round(points * 20);
  const hex = c => c.slice(1);
  const none = { style: d.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const run = (text, o = {}) => new d.TextRun({ text, ...o });
  const para = (children, o = {}) => new d.Paragraph({ children: [children].flat(), ...o });

  const cell = (content, width, o = {}) => new d.TableCell({
    width: { size: tw(width), type: d.WidthType.DXA },
    shading: o.fill && { type: d.ShadingType.CLEAR, color: 'auto', fill: hex(o.fill) },
    margins: { top: 100, bottom: 100, left: 120, right: 120 },
    verticalAlign: o.top ? d.VerticalAlign.TOP : d.VerticalAlign.CENTER,
    borders: o.borders,
    children: content,
  });
  const table = (widths, rows) => new d.Table({
    width: { size: tw(WIDTH), type: d.WidthType.DXA },
    columnWidths: widths.map(tw),
    borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
    rows,
  });
  const gap = () => para(run('', { size: 8 }), { style: 'cell' });

  const children = [];
  if (logo) children.push(para(new d.ImageRun({ type: 'png', data: logo, transformation: { width: LOGO_W * 4 / 3, height: LOGO_H * 4 / 3 } })));
  for (const b of blocks(plan)) {
    if (b.type === 'title') children.push(para(run(b.text), { heading: d.HeadingLevel.HEADING_1 }));
    else if (b.type === 'heading') children.push(para(run(b.text), { heading: d.HeadingLevel.HEADING_2 }));
    else if (b.type === 'para') children.push(para([
      ...(b.lead ? [run(`${b.lead} `, { bold: true, color: hex(NAVY) })] : []),
      run(b.text, b.small ? { size: 16, color: hex(MUTED) } : {}),
    ], { keepNext: !!b.lead }));
    else if (b.type === 'bullets') children.push(...b.items.map(t => para(run(t), { numbering: { reference: 'gold', level: 0 } })));
    else if (b.type === 'table') {
      const widths = b.widths.map(w => w * WIDTH);
      const borders = { top: none, left: none, right: none, bottom: { style: d.BorderStyle.SINGLE, size: 6, color: hex(LINE) } };
      children.push(table(widths, [
        new d.TableRow({ tableHeader: true, cantSplit: true, children: b.head.map((h, i) =>
          cell([para(run(h, { bold: true, color: 'FFFFFF', size: 18 }), { style: 'cell', keepNext: true })], widths[i], { fill: NAVY })) }),
        ...b.rows.map((r, n) => new d.TableRow({ cantSplit: true, children: r.map((c, i) => cell([
          para(runs(c).map(x => run(x.text, { size: 18, bold: x.bold || (b.boldFirst && i === 0), color: hex(x.bold || (b.boldFirst && i === 0) ? NAVY : INK) })), { style: 'cell', keepNext: n < b.rows.length - 1 }),
        ], widths[i], { borders })) })),
      ]), gap());
    } else if (b.type === 'flow') {
      const widths = b.steps.map(() => WIDTH / b.steps.length);
      const side = { style: d.BorderStyle.SINGLE, size: 18, color: 'FFFFFF' };
      const borders = { top: none, bottom: none, left: side, right: side };
      const row = (fill, make) => new d.TableRow({ cantSplit: true, children: b.steps.map((s, i) =>
        cell([make(s, i)], widths[i], { fill, borders, top: true })) });
      children.push(table(widths, [
        row(NAVY, (s, i) => para(run(i < b.steps.length - 1 ? `${s.step} \u2192` : s.step, { bold: true, color: 'FFFFFF', size: 18 }), { style: 'cell', keepNext: true })),
        row(TINT, s => para(run(s.detail, { size: 17 }), { style: 'cell' })),
      ]), gap());
    } else {
      const line = (content, o = {}) => para(content, { style: 'cell', keepNext: true, spacing: { after: 80 }, ...o });
      const white = { color: 'FFFFFF' };
      const strong = { bold: true, color: hex(GOLD) };
      children.push(table([WIDTH], [new d.TableRow({ cantSplit: true, children: [cell([
        line(run(CTA_TITLE, { font: 'Georgia', size: 28, ...white })),
        line([run('Email ', white), run(b.email, strong), run(' or call ', white), run(b.phone, strong), run(' to book a call with our Oracle EPM team.', white)]),
        line(run(CTA_NOTE, { size: 15, color: hex(LINE) }), { keepNext: false }),
      ], WIDTH, { fill: NAVY })] })]));
    }
  }

  const heading = (id, name, size, before) => ({
    id, name, basedOn: 'Normal', next: 'Normal', quickFormat: true,
    run: { font: 'Georgia', size, color: hex(NAVY) },
    paragraph: { spacing: { before, after: 100 }, keepNext: true },
  });
  const doc = new d.Document({
    styles: {
      default: { document: { run: { font: 'Calibri', size: 20, color: hex(INK) }, paragraph: { spacing: { after: 100, line: 252, lineRule: 'auto' } } } },
      paragraphStyles: [
        heading('Heading1', 'heading 1', 44, 240),
        heading('Heading2', 'heading 2', 28, 120),
        { id: 'cell', name: 'cell', basedOn: 'Normal', paragraph: { spacing: { after: 0, line: 240, lineRule: 'auto' } } },
      ],
    },
    numbering: { config: [{ reference: 'gold', levels: [{ level: 0, format: d.LevelFormat.BULLET, text: '\u2022', alignment: d.AlignmentType.LEFT,
      style: { run: { color: hex(GOLD) }, paragraph: { indent: { left: 340, hanging: 220 }, spacing: { after: 0, line: 240 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 820, bottom: 1000, left: 1133, right: 1133 } } },
      footers: { default: new d.Footer({ children: [para(
        [run(`${FOOTER}  |  `, { size: 15, color: hex(MUTED) }), new d.TextRun({ children: [d.PageNumber.CURRENT], size: 15, color: hex(MUTED) })],
        { alignment: d.AlignmentType.RIGHT })] }) },
      children,
    }],
  });
  return { d, doc };
}

// Both formats are saved the same way; some browsers ignore a link that is not on the page
function save(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { a.remove(); URL.revokeObjectURL(a.href); }, 60000);
}

// Fetches the document tools early, so the file starts saving right after the click
export function preloadDocumentTools() {
  for (const load of [() => import('jspdf'), () => import('jspdf-autotable'), () => import('docx'), loadLogo]) load().catch(() => {});
}

export async function downloadPdf(plan) {
  const pdf = await buildPdf(plan);
  save(new Blob([pdf.output('arraybuffer')], { type: 'application/pdf' }), 'AM-First-Plan.pdf');
}
export async function downloadDocx(plan) {
  const { d, doc } = await buildDocx(plan);
  save(await d.Packer.toBlob(doc), 'AM-First-Plan.docx');
}
