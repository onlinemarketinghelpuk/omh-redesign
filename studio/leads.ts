import { strToU8, zipSync } from "fflate";

// Turns form submissions into one spreadsheet: a row per lead, a column per question.
// Everything here is typed in by strangers on a public form, so nothing may run as a formula when the file is opened.

export type Lead = {
  _id: string;
  form?: string;
  page?: string;
  email?: string;
  spam?: boolean;
  submittedAt?: string;
  fields?: { label?: string; value?: string }[];
};

/** The same question is worded differently from form to form; these share a column. Any other question gets its own. */
const COLUMNS: [string, RegExp][] = [
  ["Name", /^(full|your) name$/i],
  ["Email", /^(work )?email( address)?$/i],
  ["Phone", /^phone( number)?$/i],
  ["Company", /^(company|business name)$/i],
  ["Website", /^website\b/i],
  ["Message", /^(message|what('|’| i)s the goal or problem\?)$/i],
];

const london = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
/** "2026-12-30 14:05" in UK time, whatever clock the computer is on. */
export function ukTime(iso?: string) {
  if (!iso || Number.isNaN(Date.parse(iso))) return "";
  const p = Object.fromEntries(london.formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}

/** Leads received from one UK day to another, both included. An empty end is open. */
export const between = (leads: Lead[], from: string, to: string) =>
  leads.filter((l) => {
    const day = ukTime(l.submittedAt).slice(0, 10);
    return (!from || day >= from) && (!to || (day !== "" && day <= to));
  });

export function toTable(leads: Lead[]): string[][] {
  const rows = leads.map((lead) => {
    const row: Record<string, string> = {};
    for (const { label = "", value = "" } of lead.fields ?? []) {
      const shared = COLUMNS.find(([, re]) => re.test(label.trim()))?.[0];
      // Two answers for one column: the second keeps its own question as the heading, so no answer is lost.
      let column = shared && !(shared in row) ? shared : label.trim() || "Other";
      for (let n = 2; column in row; n++) column = `${label.trim() || "Other"} (${n})`;
      row[column] = value;
    }
    row.Email ??= lead.email ?? "";
    return { ...row, Received: ukTime(lead.submittedAt), Form: lead.form ?? "", "Sent from": lead.page ?? "", Spam: lead.spam ? "Yes" : "" } as Record<string, string>;
  });
  const first = ["Received", ...COLUMNS.map(([name]) => name), "Form", "Sent from", "Spam"];
  const head = [...new Set([...first, ...rows.flatMap((r) => Object.keys(r))])];
  return [head, ...rows.map((r) => head.map((h) => r[h] ?? ""))];
}

export function toCsv(table: string[][]) {
  const cell = (v: string) => {
    // A leading = + - @ would run as a formula in Excel. A plain phone number (+44 …) is left as it is.
    const safe = /^\s*[=+\-@]/.test(v) && !/^\+?[\d\s()-]+$/.test(v) ? `'${v}` : v;
    return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  // The first character tells Excel the file is UTF-8, so £ and accents survive.
  return "\uFEFF" + table.map((r) => r.map(cell).join(",")).join("\r\n");
}

/** A real Excel file. Every answer is a text cell, so phone numbers keep their leading 0 and nothing runs as a formula. */
export function toXlsx(table: string[][]): Uint8Array {
  const xml = (v: string) =>
    v.replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const text = (v: string, style: number) => `<c t="inlineStr" s="${style}"><is><t xml:space="preserve">${xml(v)}</t></is></c>`;
  // Excel counts days from 30 December 1899.
  const date = (v: string) => (v ? `<c s="2"><v>${Date.parse(`${v.replace(" ", "T")}Z`) / 864e5 + 25569}</v></c>` : "<c/>");
  const rows = table.map((r, i) => `<row>${r.map((v, c) => (i && c === 0 ? date(v) : text(v, i ? 0 : 1))).join("")}</row>`).join("");
  const widths = table[0].map((h, i) => {
    const longest = Math.max(...table.map((r) => r[i].length));
    return `<col min="${i + 1}" max="${i + 1}" width="${Math.min(50, Math.max(h.length, longest) + 3)}" customWidth="1"/>`;
  });
  const top = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const main = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
  const office = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const rels = "http://schemas.openxmlformats.org/package/2006/relationships";
  const type = "application/vnd.openxmlformats-officedocument.spreadsheetml";
  const files = {
    "[Content_Types].xml": `${top}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/xl/workbook.xml" ContentType="${type}.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${type}.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${type}.styles+xml"/></Types>`,
    "_rels/.rels": `${top}<Relationships xmlns="${rels}"><Relationship Id="rId1" Type="${office}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    "xl/workbook.xml": `${top}<workbook ${main} xmlns:r="${office}"><sheets><sheet name="Leads" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    "xl/_rels/workbook.xml.rels": `${top}<Relationships xmlns="${rels}"><Relationship Id="rId1" Type="${office}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${office}/styles" Target="styles.xml"/></Relationships>`,
    // Styles: 0 plain, 1 bold heading, 2 date and time.
    "xl/styles.xml": `${top}<styleSheet ${main}><numFmts count="1"><numFmt numFmtId="164" formatCode="dd/mm/yyyy\\ hh:mm"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" applyFont="1"/><xf numFmtId="164" applyNumberFormat="1"/></cellXfs></styleSheet>`,
    "xl/worksheets/sheet1.xml": `${top}<worksheet ${main}><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.join("")}</cols><sheetData>${rows}</sheetData></worksheet>`,
  };
  return zipSync(Object.fromEntries(Object.entries(files).map(([name, body]) => [name, strToU8(body)])));
}
