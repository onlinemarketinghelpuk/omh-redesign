import { DownloadIcon } from "@sanity/icons/Download";
import { Button, Card, Checkbox, Container, Flex, Heading, Stack, Text, TextInput } from "@sanity/ui";
import { useToast } from "@sanity/ui/toast";
import { type SyntheticEvent, useEffect, useState } from "react";
import { type ObjectInputProps, type Tool, useClient } from "sanity";
import { between, type Lead, toCsv, toTable, toXlsx, ukTime } from "./leads";

// Runs in the browser with the signed-in person's own access, so it needs no token and no server.

type Kind = "xlsx" | "csv";

function download(leads: Lead[], name: string, kind: Kind) {
  const table = toTable(leads);
  const blob = kind === "csv"
    ? new Blob([toCsv(table)], { type: "text/csv;charset=utf-8" })
    : new Blob([toXlsx(table) as BlobPart], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${name}.${kind}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

function downloadOne(lead: Lead, kind: Kind) {
  const table = toTable([lead]);
  const who = table[1][table[0].indexOf("Name")].toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 40);
  download([lead], ["lead", ukTime(lead.submittedAt).slice(0, 10), who].filter(Boolean).join("-"), kind);
}

const LEAD = "{_id, form, page, email, spam, submittedAt, fields[]{label, value}}";

/** The icon of a lead in the list: one click downloads that lead, without opening it. */
export function DownloadLead({ id }: { id: string }) {
  const client = useClient({ apiVersion: "2024-10-01" });
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const save = async (e: SyntheticEvent) => {
    // The whole row is a link to the lead; this click must not open it.
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    setBusy(true);
    try {
      const lead = await client.fetch<Lead | null>(`*[_id == $id][0]${LEAD}`, { id: id.replace(/^drafts\./, "") }, { perspective: "published" });
      if (!lead) throw new Error("It is no longer in the list.");
      downloadOne(lead, "xlsx");
    } catch (error) {
      toast.push({ status: "error", title: "The lead could not be downloaded", description: (error as Error).message });
    }
    setBusy(false);
  };
  return (
    <span
      role="button"
      tabIndex={0}
      title="Download this lead (Excel)"
      aria-label="Download this lead (Excel)"
      aria-busy={busy}
      onClick={save}
      // Set on the element itself: the list listens for Enter before React's own onKeyDown runs, and would open the lead.
      ref={(el) => {
        if (el) el.onkeydown = (e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          e.stopPropagation();
          el.click();
        };
      }}
      style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", cursor: "pointer", opacity: busy ? 0.4 : 1 }}
    >
      <DownloadIcon style={{ fontSize: 21 }} />
    </span>
  );
}

/** The bar at the top of an open lead. It stays in view while the answers scroll. */
export function LeadInput(props: ObjectInputProps) {
  const lead = props.value as Lead | undefined;
  const save = (kind: Kind) => lead && downloadOne(lead, kind);
  return (
    <Stack gap={5}>
      <Card border padding={2} radius={2} style={{ position: "sticky", top: 0, zIndex: 10 }}>
        <Flex align="center" gap={2} wrap="wrap">
          <Button icon={DownloadIcon} text="Export to Excel" tone="primary" disabled={!lead?.fields} onClick={() => save("xlsx")} />
          <Button icon={DownloadIcon} text="Export as CSV" mode="ghost" disabled={!lead?.fields} onClick={() => save("csv")} />
        </Flex>
      </Card>
      {props.renderDefault(props)}
    </Stack>
  );
}

const daysAgo = (n: number) => ukTime(new Date(Date.now() - n * 864e5).toISOString()).slice(0, 10);
const nice = (day: string) => new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function ExportLeads() {
  const client = useClient({ apiVersion: "2024-10-01" });
  const [leads, setLeads] = useState<Lead[]>();
  const [error, setError] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [noSpam, setNoSpam] = useState(false);

  // ponytail: loads every lead and filters here, which gives live counts; filter in the query if there are ever tens of thousands.
  useEffect(() => {
    client
      .fetch<Lead[]>(`*[_type == "enquiry"] | order(submittedAt desc)${LEAD}`, {}, { perspective: "published" })
      .then(setLeads, (e: Error) => setError(e.message));
  }, [client]);

  const today = daysAgo(0);
  const ranges: [string, string, string][] = [
    ["All leads", "", ""],
    ["Today", today, today],
    ["Last 7 days", daysAgo(6), today],
    ["Last 30 days", daysAgo(29), today],
    ["This month", `${today.slice(0, 8)}01`, today],
  ];
  const inRange = between(leads ?? [], from, to);
  const chosen = noSpam ? inRange.filter((l) => !l.spam) : inRange;
  const spam = inRange.filter((l) => l.spam).length;
  const wrongWay = Boolean(from && to && from > to);
  const days = chosen.map((l) => ukTime(l.submittedAt).slice(0, 10)).filter(Boolean);
  const summary = error
    ? `The leads could not be loaded: ${error}`
    : !leads
      ? "Loading leads…"
      : wrongWay
        ? "The From date is after the To date."
        : !chosen.length
          ? "No leads in these dates."
          : `${chosen.length} ${chosen.length === 1 ? "lead" : "leads"}, ${[...new Set([days[days.length - 1], days[0]])].map(nice).join(" to ")}`;
  const save = (kind: Kind) => download(chosen, from || to ? `leads-${from || days[days.length - 1]}-to-${to || days[0]}` : `leads-all-${today}`, kind);

  return (
    <Card height="fill" overflow="auto" padding={4}>
      <Container width={1} paddingY={4}>
        <Stack gap={5}>
          <Stack gap={3}>
            <Heading as="h1" size={2}>Export leads</Heading>
            <Text muted size={1}>Choose the dates, then download one spreadsheet with a row for each lead. To export a single lead, use the download icon beside it in the list.</Text>
          </Stack>
          <Flex gap={2} wrap="wrap">
            {ranges.map(([label, a, b]) => (
              <Button key={label} text={label} mode={from === a && to === b ? "default" : "ghost"} aria-pressed={from === a && to === b} onClick={() => { setFrom(a); setTo(b); }} />
            ))}
          </Flex>
          <Flex gap={3} wrap="wrap">
            {([["From", from, setFrom], ["To", to, setTo]] as const).map(([label, value, set]) => (
              <Stack key={label} gap={2} flex={1} style={{ minWidth: 160 }}>
                <Text as="label" htmlFor={`leads-${label}`} size={1} weight="medium">{label}</Text>
                <TextInput id={`leads-${label}`} type="date" max={today} value={value} onChange={(e) => set(e.currentTarget.value)} />
              </Stack>
            ))}
          </Flex>
          {spam > 0 && (
            <Flex align="center" gap={3} as="label">
              <Checkbox checked={noSpam} onChange={(e) => setNoSpam(e.currentTarget.checked)} />
              <Text size={1}>Leave out {spam} flagged as spam</Text>
            </Flex>
          )}
          <Card border radius={2} padding={4} tone={error || wrongWay ? "critical" : "default"}>
            <Stack gap={4}>
              <Text weight="medium" role="status">{summary}</Text>
              <Flex gap={2} wrap="wrap">
                <Button icon={DownloadIcon} text="Download Excel" tone="primary" disabled={!chosen.length || wrongWay} onClick={() => save("xlsx")} />
                <Button icon={DownloadIcon} text="Download CSV" mode="ghost" disabled={!chosen.length || wrongWay} onClick={() => save("csv")} />
              </Flex>
              <Text muted size={1}>Excel keeps the 0 at the start of phone numbers. CSV suits other tools and CRMs.</Text>
            </Stack>
          </Card>
        </Stack>
      </Container>
    </Card>
  );
}

export const exportLeadsTool: Tool = { name: "export", title: "Export", icon: DownloadIcon, component: ExportLeads };
