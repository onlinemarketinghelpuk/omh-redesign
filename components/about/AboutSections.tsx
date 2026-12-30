import { FireExtinguisher, HeartHandshake, HouseHeart, Leaf, Trees, Users } from "lucide-react";
import { PledgePanels, StoryStage } from "@/components/about/AboutStoryboard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/ui/FinalCta";
import { Heading } from "@/components/ui/Heading";
import { ShowMore } from "@/components/ui/ShowMore";
import Image from "@/components/ui/SiteImage";
import { Split } from "@/components/ui/Split";
import { about, type TeamMember } from "@/lib/content/about";
import { noStop } from "@/lib/content/heading-accents";

/*
  /about-us as a storyboard (client, 30 Dec 2026): "Everyone has a story to tell" beside a wall of the real team, then the
  story played by scrolling and the sustainability stories in opening panels (AboutStoryboard.tsx). The copy is the client's
  own and stays word for word (lib/content/about.ts).
  The page before this is kept at /about-us-oldv1.
*/

const members: readonly TeamMember[] = about.team.members;
// The people with a colour portrait, in three columns of four.
const portraits = members.slice(0, 12);
const wall = [0, 1, 2].map((column) => portraits.filter((_, i) => i % 3 === column));

const tile = "flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-soft text-amber-deep dark:bg-oninverse/10 dark:text-oninverse";

const facts = [
  { Icon: Users, value: `${members.length} specialists`, label: "Marketing, development, creative and support in one team" },
  { Icon: Trees, value: "2,000+ trees", label: "Planted through the One Tree Planted initiative" },
  { Icon: Leaf, value: "Paperless since 2021", label: "Online-only working, with no office printers" },
];

export function AboutHero() {
  return (
    <section className="hero-grid relative overflow-hidden bg-warm">
      <div className="container-omh section-hero">
        <div className="rv in rv-now">
          <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div>
              <Heading as="h1" size="display" label={about.hero.eyebrow} title={`${about.hero.titleLead} ${about.hero.titleRest}`} accent={about.hero.titleLead} />
              <p className="mt-6 font-body text-h3 text-amber-deep">{noStop(about.hero.subtitle)}</p>
              <div className="mt-8 flex flex-wrap gap-3.5 max-sm:flex-col">
                <Button href="/contact-us" data-event="about_hero_cta_click">Talk to the team</Button>
                <Button href="/case-studies" variant="secondary" data-event="about_hero_work_click">See Our Work</Button>
              </div>
            </div>

            {/* Each column holds its portraits twice, so the drift (.about-wall in globals.css) has no seam. Names and
                roles are in the team section. */}
            <div role="img" aria-label="Portraits of the Online Marketing Help team" className="about-wall grid h-[540px] grid-cols-3 gap-3 overflow-hidden max-lg:h-[400px] max-sm:h-[300px]">
              {wall.map((column, c) => (
                <div key={c} className="about-wall__column">
                  {[...column, ...column].map((member, i) => (
                    <div key={i} className="relative mb-3 aspect-[4/5] overflow-hidden rounded-card bg-soft">
                      <Image src={member.photo} alt="" fill sizes="(max-width: 1024px) 33vw, 180px" className="object-cover object-top" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <ul className="mt-12 grid gap-x-8 gap-y-6 rounded-card border border-line bg-surface p-card md:grid-cols-3">
            {facts.map(({ Icon, value, label }) => (
              <li key={value} className="flex gap-4">
                <span className={tile} aria-hidden><Icon className="size-5" strokeWidth={1.75} /></span>
                <span>
                  <span className="block font-sans text-h4 font-semibold">{value}</span>
                  <span className="mt-1 block text-base leading-snug text-ink/75">{label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const pictures = [
  { src: "/images/about/melissa-2026.webp", alt: "Melissa, CEO of Online Marketing Help", position: "object-[50%_30%]" },
  { src: "/images/Services/Local SEO.webp", alt: "Two business owners planning their marketing at a laptop", position: "object-[50%_40%]" },
  { src: "/images/Solutions/2.webp", alt: "Two of the team mapping channels and priorities against a marketing plan on a whiteboard", position: "object-[50%_18%]" },
  { src: "/images/Services/Images on the pages/WordPress maintenance.webp", alt: "A specialist checking a website on a reporting dashboard", position: "object-center" },
];

export function AboutStory() {
  return (
    <section className="bg-surface">
      <div className="container-omh section-md">
        <StoryStage
          heading={<Heading label="Our story" title="Built after struggling to find a transparent agency" />}
          frames={about.hero.story.map((text, i) => ({ ...pictures[i], text }))}
        />
      </div>
    </section>
  );
}

/* The wide shot: the team photo fills the right of the black band and fades into it. */
export function AboutAwards() {
  return (
    <section className="relative overflow-hidden bg-inverse text-oninverse">
      <div className="relative max-lg:aspect-[16/9] max-sm:aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%]">
        <Image src="/images/home/agency-collaboration.webp" alt="The Online Marketing Help team working together on a client campaign" fill sizes="(max-width: 1024px) 100vw, 56vw" className="object-cover" />
        <span aria-hidden className="absolute inset-0 bg-linear-to-t from-inverse via-inverse/20 to-transparent lg:bg-linear-to-r lg:via-inverse/40" />
      </div>
      <div className="container-omh relative section-md max-lg:[--section-pt:0px]">
        <Reveal className="lg:w-[52%] lg:py-8">
          <Heading label={about.awards.label} light title={`${about.awards.titleLead} ${about.awards.titleRest}`} accent={about.awards.titleLead} accentClassName="text-amber" />
          {about.awards.body.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-body leading-relaxed text-oninverse/85">{paragraph}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function AboutSustainability() {
  const s = about.sustainability;
  return (
    <section className="bg-warm">
      <div className="container-omh section-md">
        <Reveal>
          <Heading label={s.label} title={s.title} />
          <div className="mt-6 grid gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {s.body.map((paragraph) => <p key={paragraph} className="text-body leading-relaxed text-ink/75">{paragraph}</p>)}
          </div>
        </Reveal>
        <Reveal>
          <PledgePanels items={s.initiatives} />
        </Reveal>
      </div>
    </section>
  );
}

/* Each charity's paragraphs sit in that charity's own card; the last paragraph is the invitation. */
export function AboutCharity() {
  const c = about.charity;
  const [lead, services, orphans, firstFire, secondFire, invitation] = c.body;
  const causes = [
    { ...c.causes[0], Icon: HouseHeart, body: [orphans], className: "lg:col-span-4" },
    { ...c.causes[1], Icon: FireExtinguisher, body: [firstFire, secondFire], className: "lg:col-span-8" },
  ];

  return (
    <section className="bg-surface">
      <div className="container-omh section-md">
        <Reveal>
          <Split ratio="5/7" align="start">
            <div><Heading label={c.label} title={`${c.titleLead} ${c.titleRest}`} accent={c.titleLead} /></div>
            <div className="grid gap-5">
              <p className="text-body leading-relaxed text-ink/75">{lead}</p>
              <p className="text-body leading-relaxed text-ink/75">{services}</p>
            </div>
          </Split>
        </Reveal>

        <Reveal className="mt-header">
          <ul className="grid gap-grid lg:grid-cols-12">
            {causes.map(({ name, note, Icon, body, className }) => (
              <li key={name} className={`rounded-card border border-line bg-surface p-card transition-colors duration-300 hover:border-amber ${className}`}>
                <span className="flex size-12 items-center justify-center rounded-[10px] bg-amber text-white" aria-hidden><Icon className="size-6" strokeWidth={1.75} /></span>
                <h3 className="mt-5 font-sans text-h4 font-semibold">{name}</h3>
                <p className="mt-2 text-body font-medium leading-relaxed">{note}</p>
                <div className={`mt-4 grid gap-x-10 gap-y-4 ${body.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {body.map((paragraph) => <p key={paragraph} className="text-body leading-relaxed text-ink/75">{paragraph}</p>)}
                </div>
              </li>
            ))}
            <li className="flex items-center gap-x-10 gap-y-6 rounded-card bg-amber p-card text-white max-lg:flex-col max-lg:items-start lg:col-span-12">
              <HeartHandshake className="size-10 shrink-0" strokeWidth={1.5} aria-hidden />
              <p className="flex-1 text-lead leading-relaxed">{invitation}</p>
              <Button href="/contact-us" variant="secondary" className="shrink-0 max-sm:w-full" data-event="about_charity_cta_click">Tell us about a charity</Button>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function AboutTeam() {
  const t = about.team;
  return (
    <section id="team" className="scroll-mt-20 bg-surface">
      <div className="container-omh section-md">
        <Reveal>
          <Split ratio="5/7" align="start">
            <div><Heading label={t.label} title={`${t.titleLead} ${t.titleRest}`} accent={t.titleLead} /></div>
            <div className="grid gap-5">
              {t.body.map((paragraph) => <p key={paragraph} className="text-body leading-relaxed text-ink/75">{paragraph}</p>)}
            </div>
          </Split>
        </Reveal>

        <Reveal>
          {/* Phones show three rows of two and a button for the rest. */}
          <ShowMore as="ul" limit={6} noun="team members" className="mt-header grid grid-cols-2 gap-grid max-sm:gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {members.map((member) => <li key={member.name}><TeamCard member={member} /></li>)}
          </ShowMore>
        </Reveal>
      </div>
    </section>
  );
}

/* Seven people have no portrait yet: their file is a picture of the old logo, so the card draws today's logo instead. */
const NO_PORTRAIT = ["Aaron", "Molly", "Tania", "Matt", "Christian", "Argin", "Katie"];

/* Motion lives in globals.css (.team-card). Photos stay in full colour (client, Dec 2026). */
function TeamCard({ member }: { member: TeamMember }) {
  return (
    <figure className="team-card">
      <div className="team-card__photo relative aspect-[4/5] overflow-hidden bg-soft">
        {NO_PORTRAIT.includes(member.name) ? (
          <span aria-hidden className="absolute inset-0 flex items-center justify-center px-[22%]">
            <Image src="/images/logo-dark.webp" alt="" width={240} height={80} className="h-auto w-full dark:hidden" />
            <Image src="/images/logo-white.webp" alt="" width={240} height={80} className="hidden h-auto w-full dark:block" />
          </span>
        ) : (
          <Image src={member.photo} alt={`${member.name}, ${member.role} at Online Marketing Help`} fill sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 17vw" className="object-cover object-top" />
        )}
      </div>
      <figcaption className="team-card__caption">
        <p className="font-sans text-h4 font-semibold text-ink">{member.name}</p>
        <p className="mt-1 text-base leading-snug text-muted">{member.role}</p>
      </figcaption>
    </figure>
  );
}

export function AboutFinalCTA() {
  return <FinalCta title="Bring the right specialists into your next stage of growth" titleAccent="next stage of growth" />;
}
