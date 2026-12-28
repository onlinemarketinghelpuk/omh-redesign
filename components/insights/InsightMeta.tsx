const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatInsightDate(value: string) {
  return dateFormatter.format(new Date(value));
}
