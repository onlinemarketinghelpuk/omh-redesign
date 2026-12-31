import Link from "next/link";
import { ArrowRight, BadgeCheck, UsersRound } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { TeamMarquee } from "@/components/TeamMarquee";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { Heading } from "@/components/ui/Heading";
import Image from "@/components/ui/SiteImage";
import { about } from "@/lib/content/about";
import { lawFirmPpc } from "@/lib/content/law-firm-ppc";

/* About us and our team (client, 21 Dec 2026, after a reference layout): Melissa's photo on an offset accent block, a short
   introduction, three facts, then buttons to /about-us and to its team section. Copy is a first version from facts
   already on the site; the client will replace it. */
/* Everyone on the About page roster but Melissa, who has the big photo. */
const TEAM = about.team.members.filter((m) => m.name !== "Melissa");

/** On the homepage, /case-studies and above the FAQ on every service page (client, 31 Dec 2026). `event` names the page in analytics;
    `law` keeps the law firm wording. */
export function AboutTeam({ event, law }: { event: string; law?: boolean }) {
  const p = lawFirmPpc.lead;
  return (
    <Band label={p.label} labelStyle="none">
      <Reveal>
        <div className="grid items-center gap-x-16 gap-y-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] max-lg:gap-x-10">
          <div className="relative w-full max-w-[440px] pb-4 pr-4 max-md:mx-auto">
            <span aria-hidden className="absolute inset-0 left-4 top-4 rounded-[20px] bg-amber" />
            <div className="relative aspect-[7/8] overflow-hidden rounded-[20px] bg-warm">
              <Image src={p.photo} alt={p.alt} fill sizes="(min-width: 768px) 440px, 100vw" className="object-cover" style={{ objectPosition: "50% 80%" }} />
            </div>
            {/* Name card over the photo: Melissa and her role (client, 21 Dec 2026; replaced the "real talk" tag and the pill
                under the heading). */}
            <p className="absolute bottom-10 left-4 flex items-center gap-3 rounded-[14px] bg-surface/95 py-2.5 pl-2.5 pr-5 shadow-[0_18px_36px_-16px_rgb(0_0_0/0.45)] backdrop-blur max-sm:bottom-8">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber text-white">
                <BadgeCheck className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block font-sans text-base font-semibold text-ink">{p.role.split(", ")[0]}</span>
                <span className="mt-0.5 block text-sm text-muted">{p.role.split(", ").slice(1).join(", ")}</span>
              </span>
            </p>
          </div>
          <div className="min-w-0">
            <Heading label={p.label} title={p.title} accent={p.accent} />
            {[p.body[0], law ? p.body[1] : p.general].map((t) => (
              <p key={t} className="mt-5 text-body leading-relaxed text-ink/75">{t}</p>
            ))}
            {/* One card: "Meet our team" with a link to the About page roster, then the team drifting past in circles
                (client, 21 Dec 2026). */}
            <div className="mt-8 flex items-center overflow-hidden rounded-card border border-line bg-surface shadow-[0_18px_40px_-28px_rgb(0_0_0/0.35)] max-sm:flex-col max-sm:items-stretch">
              <div className="flex shrink-0 items-center gap-3.5 px-5 py-4 sm:border-r sm:border-line max-sm:border-b max-sm:border-line">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber/12 text-amber-deep">
                  <UsersRound className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block font-sans text-base font-semibold">{p.teamTitle}</span>
                  <Link href="/about-us#team" data-event={`${event}_about_team`} className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-amber-deep hover:underline">
                    See everyone <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </span>
              </div>
              <div className="min-w-0 flex-1 py-3.5">
                <TeamMarquee people={TEAM} />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Band>
  );
}
