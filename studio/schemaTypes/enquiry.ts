import { createElement } from "react";
import { defineArrayMember, defineField, defineType } from "sanity";
import { DownloadLead, LeadInput } from "../ExportLeads";

// Every form on the site posts to app/api/enquiry, which stores one of these
// before emailing. That makes the Studio the submissions dashboard, and means
// an SMTP outage can't lose a lead. ponytail: no database, no form service.
export const enquiry = defineType({
  name: "enquiry",
  title: "Form submission",
  type: "document",
  readOnly: true,
  components: { input: LeadInput },
  fields: [
    defineField({ name: "form", title: "Form", type: "string" }),
    // Set when the honeypot was filled. Kept rather than discarded: the trap
    // has caught real people before, so nothing is thrown away on its word.
    defineField({ name: "spam", title: "Flagged as spam", type: "boolean" }),
    defineField({ name: "page", title: "Sent from", type: "string" }),
    defineField({ name: "submittedAt", title: "Received", type: "datetime" }),
    defineField({ name: "email", title: "Reply to", type: "string" }),
    defineField({
      name: "fields",
      title: "Answers",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "field",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "value", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { leadId: "_id", title: "form", page: "page", email: "email", date: "submittedAt", spam: "spam" },
    prepare: ({ leadId, title, page, email, date, spam }) => ({
      media: createElement(DownloadLead, { id: leadId }), // the icon in the list downloads the lead
      title: `${spam ? "⚠ Spam? · " : ""}${title || "Form submission"}`,
      // Page first: with 15 forms feeding one list, where it came from is the
      // fastest way to tell submissions apart.
      subtitle: [page, email, date && new Date(date).toLocaleString("en-GB")]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
