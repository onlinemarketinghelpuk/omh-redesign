// node leads.test.mjs [folder]: checks the export; with a folder it also writes sample files there to open in Excel.
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { strFromU8, unzipSync } from "fflate";
import { between, toCsv, toTable, toXlsx, ukTime } from "./leads.ts";

const f = (o) => Object.entries(o).map(([label, value]) => ({ label, value }));
const leads = [
  { _id: "a", form: "Contact enquiry", page: "/book-a-consultation", email: "a@example.com", submittedAt: "2026-12-30T00:10:00.000Z",
    fields: f({ "Full name": "Zoë \"Zed\" O'Neil", "Work email": "a@example.com", Phone: "02034893934", "Rough budget": "Over £10,000", "What's the goal or problem?": "Line one\nline two, <b>&" }) },
  { _id: "b", form: "Demo booking", spam: true, submittedAt: "2026-07-01T23:30:00.000Z",
    fields: f({ "Your name": '=HYPERLINK("http://x","y")', Email: "b@example.com", "Phone number": "+44 20 3489 3934", Message: "Hi", "What is the goal or problem?": "More" }) },
];
const table = toTable(leads);
const [head, a, b] = table;
const at = (row, h) => row[head.indexOf(h)];

assert.equal(ukTime("2026-07-01T23:30:00.000Z"), "2026-07-02 00:30"); // summer time
assert.deepEqual(between(leads, "2026-07-02", "2026-07-02").map((l) => l._id), ["b"]);
assert.deepEqual(between(leads, "2026-12-30", "").map((l) => l._id), ["a"]);
assert.equal(between(leads, "", "").length, 2);
assert.equal(new Set(head).size, head.length);
assert.equal(at(a, "Phone"), "02034893934");
assert.equal(at(b, "Message"), "Hi");
assert.equal(at(b, "What is the goal or problem?"), "More"); // a second answer for one column is kept
assert.equal(at(b, "Spam"), "Yes");

const csv = toCsv(table);
assert.ok(csv.startsWith("\uFEFFReceived,"));
assert.ok(csv.includes(`"'=HYPERLINK(""http://x"",""y"")"`)); // cannot run
assert.ok(csv.includes(",+44 20 3489 3934,"));
assert.ok(csv.includes('"Line one\nline two, <b>&"'));

const sheet = strFromU8(unzipSync(toXlsx(table))["xl/worksheets/sheet1.xml"]);
assert.ok(!sheet.includes("<f>"));
assert.ok(sheet.includes('preserve">02034893934<') && sheet.includes("&lt;b&gt;&amp;"));

const out = process.argv[2];
if (out) { writeFileSync(`${out}/sample.xlsx`, toXlsx(table)); writeFileSync(`${out}/sample.csv`, csv); }
console.log("leads export: all checks passed");
