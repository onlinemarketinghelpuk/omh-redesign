// Dental sections with no counterpart on /ai-voice-agents (21 Oct 2026), from the previous dental page (git tag
// dental-oldv1): the call scenario videos and a practice's day of calls. They take the place of the main page's
// comparison table and fit checker. Templates: lib/content/video-steps.ts, lib/content/voice-extras.ts.
import { videoPanels, type VideoStep } from "@/lib/content/video-steps";
import { extrasMarkup } from "@/lib/content/voice-extras";

// Six portrait sample videos (YouTube Shorts, client 7 Dec 2026), in the client's order, as the law firms page's
// panels (client, 30 Dec 2026; they were the path). Icons come from this page's sprite (voice-dental/markup.ts).
const steps: VideoStep[] = [
  ["Emergency Dental Enquiry & Urgent Appointment Routing", 51, "dRv7Chp7Wm4", "timer"],
  ["Dental Treatment Enquiry", 41, "b2Kc7XzKXzs", "tooth"],
  ["Missed Call Callback & New Lead Qualification", 48, "nqM2O-glNik", "phone-missed"],
  ["Post-Treatment Follow-up", 35, "rtzofs6IMQk", "message"],
  ["Dental Payment & Finance Information", 49, "QXBJGSWVa8w", "tag"],
  ["Human Handover & Complex Patient Enquiry", 49, "RLNDxEmkAYY", "transfer"],
];

export const dentalExtrasMarkup = videoPanels({ steps, h2: `Dental practice calls, <span class="hl">step by step</span>`, track: "Dental" }) + extrasMarkup({
  day: {
    eyebrow: "A day at your practice",
    h2: `Calls don't arrive evenly,<br class="max-sm:hidden"> <span class="hl">neither do the misses</span>`,
    intro: "An illustrative weekday at a busy three-surgery practice. Most missed calls land in the 8am rush, over lunch and after closing, which is exactly when nobody is free to pick up.",
    // Hour, calls, answered by the team, closed (previous dental page): 232 calls, 79 missed.
    hours: [
      ["07", 6, 0, true], ["08", 34, 20], ["09", 24, 20], ["10", 18, 17], ["11", 16, 16], ["12", 22, 12], ["13", 20, 11],
      ["14", 15, 14], ["15", 14, 14], ["16", 17, 15], ["17", 21, 14], ["18", 12, 0, true], ["19", 8, 0, true], ["20", 5, 0, true],
    ],
    axis: 36,
    aria: "Bar chart of calls by hour from 7am to 8pm. 232 calls, 79 missed, mostly in the 8am rush, at lunch and after closing.",
    unit: "practice",
    moments: [
      ["08:00", "The morning rush", "Patients in pain ring at 8 on the dot. One receptionist, two lines and a queue at the desk."],
      ["12:30", "Lunch cover", "One person on the desk, or nobody. The phone rings out while they check a patient in."],
      ["18:00", "After closing", "Patients ring after work. Voicemail picks up and many hang up without leaving a message."],
    ],
  },
});
