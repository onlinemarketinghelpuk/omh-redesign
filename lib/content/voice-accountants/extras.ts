// Accountants section with no counterpart on /ai-voice-agents (26 Oct 2026): a year at your firm, as one weekday of
// calls with illustrative figures (brief section 3). It takes the place of the main page's comparison table and fit
// checker. Template: lib/content/voice-extras.ts.
import { videoPath, type VideoStep } from "@/lib/content/video-steps";
import { extrasMarkup } from "@/lib/content/voice-extras";

// Six portrait sample videos (YouTube Shorts, client 9 Dec 2026), in the client's order, as the path (like dentists).
const steps: VideoStep[] = [
  ["Appointment Booking", 118, "rPlcP-f0EK8"],
  ["Tax Return Enquiry", 107, "fxLpJ4s0lc0"],
  ["Service Enquiry & Pricing", 139, "jjarjvhYXaQ"],
  ["Documents & Tax Return Status", 101, "7hsa9T6Lwwo"],
  ["Financial Adviser Enquiry", 120, "TzQJdCnum3k"],
  ["Missed Call Follow-Up & Callback", 121, "1-8ccPzY3ts"],
];

export const accountantsExtrasMarkup = videoPath({ steps, h2: `Accountancy firm calls, <span class="hl">step by step</span>`, track: "Accountants" }) + extrasMarkup({
  day: {
    eyebrow: "A year at your firm",
    h2: `Calls don't spread out evenly.<br class="max-sm:hidden"> <span class="hl">Neither does the tax year.</span>`,
    intro: "An illustrative week at a firm with six fee earners. Most missed calls land first thing, over lunch and after 5pm. Then January arrives, and the phone doesn't stop until the 31st. A missed new enquiry rarely leaves a voicemail. They ring the next firm on the list.",
    // Hour, calls, answered by the team, closed (illustrative, a six-person firm): 230 calls, 86 missed.
    hours: [
      ["08", 5, 0, true], ["09", 34, 20], ["10", 26, 21], ["11", 22, 19], ["12", 20, 13], ["13", 21, 11], ["14", 19, 17],
      ["15", 18, 16], ["16", 17, 15], ["17", 20, 12], ["18", 12, 0, true], ["19", 8, 0, true], ["20", 5, 0, true], ["21", 3, 0, true],
    ],
    axis: 40,
    aria: "Bar chart of calls by hour from 8am to 9pm. 230 calls, 86 missed, mostly first thing, over lunch and after 5pm.",
    unit: "firm",
    moments: [
      ["09:00", "Monday morning", "Clients ring with questions saved up over the weekend. Your team is already in meetings."],
      ["12:30", "Everyone with a client", "Reviews, year-end meetings and calls with HMRC. Nobody is free to pick up."],
      ["January", "self-assessment", "The busiest month of the year, and the month your team has the least time for the phone."],
    ],
  },
});
