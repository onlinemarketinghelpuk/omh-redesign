import {
  BadgeCheck, Banknote, Boxes, Building2, ChartColumn, CircleHelp, ClipboardList, Coins, Compass, CreditCard, Eye, Filter, Gauge, Handshake,
  LayoutTemplate, ListChecks, MapPin, MapPinned, Megaphone, MessageCircleQuestion, MessagesSquare, MousePointerClick, Navigation, PackageCheck, PanelsTopLeft, PhoneCall,
  Route, ScanSearch, Search, SearchX, ShieldCheck, ShoppingCart, Smartphone, Split, Store, Target, Timer, TrendingUp, Trophy, UserRoundCheck, Users, Waypoints,
  type LucideIcon,
} from "lucide-react";

/* How each /solutions page looks (30 Dec 2026): which version of every section it takes, its pictures and its icons, so no
   two of the five share a layout. The media section keeps the pictures it always had. The wording is in lib/content/solutions.ts; icon lists follow the order of the copy. */

export type Photo = { src: string; alt: string; position?: string };
type Icons = readonly LucideIcon[];
export type Look = {
  /** row: centred words over the journey side by side. Otherwise the journey stands beside the words. */
  hero: Photo & { row?: boolean; points: Icons; path: Icons };
  problem: { kind: "photo" | "photo-right" | "bento" | "row"; photo?: Photo; icons: Icons };
  outcomes: { kind: "cards" | "photo" | "side"; photo?: Photo; icons: Icons };
  media: { kind: "wide" | "wide-right" | "trio"; /** Leave out for a screenshot: it stands whole on the brand mat. */ imagePosition?: string; journey?: Icons };
  approach: { kind: "stage"; photos: readonly Photo[] } | { kind: "path" | "panel" };
  services: "glow" | "cards" | "wide";
  fit: "pair" | "tiles";
};

const S = "/images/Services";
const P = `${S}/Images on the pages`;
const couple = { src: `${S}/Local SEO.webp`, alt: "Two business owners planning their marketing at a laptop", position: "50% 40%" };
const team = { src: "/images/home/agency-collaboration.webp", alt: "The Online Marketing Help team working together on a client campaign", position: "50% 40%" };
/** Opens the media section of all five. */
export const review = { src: "/images/home/campaign-review.webp", alt: "Marketing campaign planning and review", position: "50% 30%" };
const charts = { src: `${S}/Amazon PPC.webp`, alt: "Two colleagues going through campaign charts beside a laptop", position: "50% 30%" };
const desk: Photo = { src: `${S}/Amazon PPC 1 (1).webp`, alt: "A marketer comparing printed charts with a page on a laptop", position: "60% 40%" };
const pointing = { src: `${S}/Amazon PPC 1 (2).webp`, alt: "A marketer pointing out a detail on a web page", position: "60% 40%" };
const checking = { src: `${P}/WordPress maintenance.webp`, alt: "A specialist checking a website on a reporting dashboard", position: "50% 40%" };
const whiteboard = { src: "/images/Solutions/2.webp", alt: "Two marketers planning channels and priorities against a digital marketing map on a whiteboard", position: "50% 30%" };

export const looks: Record<string, Look> = {
  "grow-local-visibility": {
    hero: { ...couple, points: [Store, MapPinned, ChartColumn], path: [MapPin, PanelsTopLeft, PhoneCall] },
    problem: {
      kind: "photo",
      photo: { src: `${S}/local seo 1.webp`, alt: "A person finding a local business on a phone map", position: "50% 45%" },
      icons: [Trophy, MapPinned, CircleHelp, ChartColumn],
    },
    outcomes: { kind: "photo", photo: { src: `${S}/SEO 2.webp`, alt: "A tablet showing a Google search being typed", position: "50% 40%" }, icons: [BadgeCheck, PanelsTopLeft, PhoneCall] },
    media: { kind: "wide", imagePosition: "50% 50%", journey: [Store, PanelsTopLeft, PhoneCall] },
    approach: { kind: "path" },
    services: "cards",
    fit: "tiles",
  },
  "generate-qualified-leads": {
    hero: { ...charts, row: true, points: [UserRoundCheck, LayoutTemplate, ChartColumn], path: [Search, PanelsTopLeft, UserRoundCheck] },
    problem: { kind: "bento", photo: desk, icons: [Filter, Banknote, Split, MessagesSquare] },
    outcomes: { kind: "cards", icons: [Target, LayoutTemplate, Gauge] },
    media: { kind: "wide-right", imagePosition: "50% 35%", journey: [Search, PanelsTopLeft, ClipboardList, Handshake] },
    approach: { kind: "stage", photos: [team, pointing, checking, couple] },
    services: "glow",
    fit: "pair",
  },
  "increase-ecommerce-sales": {
    hero: { src: `${S}/Shopify Development 1.webp`, alt: "A shopper choosing a product in an online store", position: "50% 45%", row: true, points: [Eye, Store, ChartColumn], path: [Megaphone, PackageCheck, CreditCard, ChartColumn] },
    problem: { kind: "row", icons: [Coins, MessageCircleQuestion, Smartphone, ChartColumn] },
    outcomes: { kind: "side", icons: [Users, ShieldCheck, ShoppingCart, TrendingUp] },
    media: { kind: "trio", journey: [Users, Store, ChartColumn] },
    approach: { kind: "panel" },
    services: "wide",
    fit: "pair",
  },
  "improve-website-conversion": {
    hero: { ...pointing, points: [ScanSearch, LayoutTemplate, ChartColumn], path: [Eye, ShieldCheck, MousePointerClick] },
    problem: {
      kind: "bento",
      photo: { src: `${P}/WordPress Development.webp`, alt: "A business owner looking at a website problem late in the evening", position: "40% 40%" },
      icons: [SearchX, Timer, Smartphone, CircleHelp],
    },
    outcomes: { kind: "photo", photo: checking, icons: [Eye, ShieldCheck, MousePointerClick] },
    media: { kind: "wide-right" },
    approach: { kind: "path" },
    services: "glow",
    fit: "tiles",
  },
  "outsource-digital-marketing": {
    hero: { ...team, row: true, points: [Users, Boxes, ClipboardList], path: [ListChecks, Route, ChartColumn, Compass] },
    problem: { kind: "photo-right", photo: desk, icons: [Waypoints, Users, ChartColumn, Timer] },
    outcomes: { kind: "cards", icons: [Route, Users, Compass] },
    media: { kind: "wide", imagePosition: "50% 30%" },
    approach: { kind: "stage", photos: [charts, whiteboard, checking, couple] },
    services: "cards",
    fit: "pair",
  },
};

/** What the definition names (local visibility), and the two options compared (outsourcing). */
export const factorIcons: Icons = [Target, Navigation, Trophy];
export const optionIcons: Icons = [Building2, Users];
export const verdictIcon = Handshake;

/** One picture per service, also on the "Related services" cards (components/RelatedServices.tsx). */
export const serviceLooks: Record<string, { icon: LucideIcon; photo: string }> = {
  "/local-seo": { icon: MapPin, photo: `${S}/local-seo-hero.webp` },
  "/seo-services": { icon: Search, photo: `${S}/seo-services-hero.webp` },
  "/wordpress-development": { icon: LayoutTemplate, photo: `${S}/wordpress-development-hero.webp` },
  "/google-adwords-ppc": { icon: MousePointerClick, photo: `${S}/google-ads-hero.webp` },
  "/social-media-paid-advertising": { icon: Megaphone, photo: `${S}/paid-social-hero.webp` },
  "/social-media-marketing-services": { icon: MessagesSquare, photo: `${S}/social-media-management-hero.webp` },
  "/shopify-development": { icon: Store, photo: `${S}/shopify-development-hero.webp` },
  "/amazon-ppc-advertising-agency-uk": { icon: PackageCheck, photo: `${S}/amazon-ppc-hero.webp` },
  "/wordpress-website-maintenance": { icon: ShieldCheck, photo: `${S}/website-maintenance-hero.webp` },
  "/website-designs": { icon: PanelsTopLeft, photo: `${S}/website-designs-hero.webp` },
  "/ecommerce-seo-services": { icon: ShoppingCart, photo: `${S}/ecommerce-seo-hero.webp` },
  "/facebook-marketing-agency": { icon: Users, photo: `${S}/facebook-marketing-hero.webp` },
};
