import type { ReactNode } from "react";
import {
  Bell, Bookmark, Camera, ChevronDown, ChevronLeft, ChevronRight, CircleUserRound, Clapperboard, Compass, Ellipsis, EllipsisVertical, FlaskConical, Forward, Globe,
  Heart, House, Link2, MapPin, Menu, MessageCircle, MessageSquareText, Mic, Plus, Repeat2, RotateCw, ScanLine, Search, Send, ShoppingBag, ShoppingCart, SkipForward, Store,
  ThumbsDown, ThumbsUp, Tv, TvMinimalPlay, UserRound, UsersRound, VolumeX, X, Zap,
} from "lucide-react";
import { AiUgcVideo } from "@/components/services/AiUgcVideo";
import type { aiUgcVideoAds } from "@/lib/content/ai-ugc-video-ads";

/* The phones of the placements slider (client, 27 Dec 2026: "like vibiz.ai, with proper app and latest device mockup").
   A current iPhone Pro drawn in CSS (.ugc-phone in globals.css) around each app's own screen. Everything is in the
   phone's real units (a 402 x 874 screen, iOS text sizes) and the slider shows it at 60%, so proportions are true.
   Mock-ups: hidden from screen readers, who get the list of placements instead. The apps stay
   in their own colours in both themes. No like or view counts: where an app shows a number, its button's name stands. */
export type Placement = (typeof aiUgcVideoAds)["platforms"]["placements"][number];

const APP = { facebook: "#0866ff", instagram: "#4a5df9", tiktok: "#fe2c55", cyan: "#25f4ee", shorts: "#f03", sky: "#3ea6ff", basket: "#ffd814", teal: "#007185", shop: "#5a31f4", ytDark: "#0f0f0f", ytAd: "#fc0", ring: "linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf)" };
export const SHORTS_MARK = "m18.931 9.99-1.441-.601 1.717-.913a4.48 4.48 0 0 0 1.874-6.078 4.506 4.506 0 0 0-6.09-1.874L4.792 5.929a4.504 4.504 0 0 0-2.402 4.193 4.521 4.521 0 0 0 2.666 3.904c.036.012 1.442.6 1.442.6l-1.706.901a4.51 4.51 0 0 0-2.369 3.967A4.528 4.528 0 0 0 6.93 24c.725 0 1.437-.174 2.08-.508l10.21-5.406a4.494 4.494 0 0 0 2.39-4.192 4.525 4.525 0 0 0-2.678-3.904ZM9.597 15.19V8.824l6.007 3.184z";
const col = "flex flex-col items-center gap-1 text-xs font-medium";

function Status({ className = "" }: { className?: string }) {
  return (
    <div className={`relative z-10 flex h-[62px] shrink-0 items-center justify-between pl-[52px] pr-8 pt-2 text-base font-semibold ${className}`}>
      9:41
      <svg viewBox="0 0 80 14" fill="currentColor" className="h-3.5 w-20">
        <rect x="0" y="8.5" width="3.2" height="4.5" rx="1" /><rect x="4.9" y="6" width="3.2" height="7" rx="1" /><rect x="9.8" y="3.4" width="3.2" height="9.6" rx="1" /><rect x="14.7" y="0.8" width="3.2" height="12.2" rx="1" />
        <g fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M24.6 5.2a11 11 0 0 1 15.2 0" /><path d="M27.3 8.1a7 7 0 0 1 9.8 0" /></g><path d="m32.2 13 2.7-2.9a3.9 3.9 0 0 0-5.4 0z" />
        <rect x="47.5" y="1" width="25" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.4" /><rect x="49.3" y="2.8" width="21.4" height="8.4" rx="2.3" /><path d="M74 5v4.2a2.3 2.3 0 0 0 0-4.2z" opacity="0.5" />
      </svg>
    </div>
  );
}

const Avatar = ({ className = "size-9" }: { className?: string }) => <span className={`flex shrink-0 items-center justify-center rounded-full bg-amber font-sans font-semibold text-white ${className}`}>Y</span>;
const Mute = ({ className }: { className: string }) => <span className={`absolute flex size-8 items-center justify-center rounded-full bg-black/55 text-white ${className}`}><VolumeX className="size-4" /></span>;
const Shot = ({ src, className }: { src?: string; className: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" loading="lazy" decoding="async" draggable={false} className={`object-cover ${className}`} />
);
/* The row of tabs along the bottom, 83px with the home bar's space. */
const Tabs = ({ className = "", children }: { className?: string; children: ReactNode }) => <div className={`relative flex h-[83px] shrink-0 items-start justify-around px-2 pt-2.5 ${className}`}>{children}</div>;
/* A full-screen video with the app drawn over it. `end` is the space kept for the tabs. */
const Full = ({ item, end = "bottom-[83px]" }: { item: Placement; end?: string }) => (
  <div className={`absolute inset-x-0 top-0 overflow-hidden ${end}`}>
    <AiUgcVideo {...item.clip} label="" />
    <span className="absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0.4),transparent_18%,transparent_55%,rgb(0_0_0/0.7))]" />
  </div>
);

const screens: Record<Placement["app"], (item: Placement) => ReactNode> = {
  tiktok: (item) => (
    <div className="flex h-full flex-col bg-black text-white">
      <Full item={item} />
      <Status />
      <div className="relative flex items-center justify-between px-4 text-base font-semibold">
        <Tv className="size-6" />
        <span className="flex gap-5"><span className="opacity-65">Following</span><span className="opacity-65">Shop</span><span className="relative">For You<span className="absolute -bottom-1.5 left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-full bg-white" /></span></span>
        <Search className="size-6" />
      </div>
      <div className="relative mt-auto flex items-end gap-3 px-3 pb-3.5">
        <div className="min-w-0 flex-1">
          <p className="text-base font-semibold">Your brand</p>
          <p className="mt-1 text-base leading-snug">{item.caption}</p>
          <p className="mt-2 flex gap-1.5 text-xs"><span className="rounded bg-white/20 px-1.5 py-0.5">Sponsored</span><span className="rounded bg-white/20 px-1.5 py-0.5">AI-generated</span></p>
          <p className="mt-3 flex items-center justify-between rounded-md px-4 py-3 text-base font-semibold" style={{ background: APP.tiktok }}>{item.button}<ChevronRight className="size-5" /></p>
        </div>
        <div className="flex w-14 flex-col items-center gap-4">
          <span className="relative mb-2"><Avatar className="size-12 border border-white text-lg" /><span className="absolute -bottom-2 left-1/2 flex size-5 -translate-x-1/2 items-center justify-center rounded-full" style={{ background: APP.tiktok }}><Plus className="size-3.5" strokeWidth={3} /></span></span>
          <span className={col}><Heart className="size-8" fill="currentColor" />Like</span>
          <span className={`${col} relative`}><MessageCircle className="size-8" fill="currentColor" /><Ellipsis className="absolute top-1.5 size-5 text-black" strokeWidth={3} />Comment</span>
          <span className={col}><Bookmark className="size-8" fill="currentColor" />Save</span>
          <span className={col}><Forward className="size-8" fill="currentColor" />Share</span>
          <span className="flex size-11 items-center justify-center rounded-full bg-[conic-gradient(#111,#444,#111,#444,#111)]"><Avatar className="size-6 text-xs" /></span>
        </div>
      </div>
      <Tabs>
        <span className={col}><House className="size-6" fill="currentColor" />Home</span>
        <span className={`${col} opacity-65`}><UsersRound className="size-6" />Friends</span>
        <span className="flex h-7 w-11 items-center justify-center rounded-lg bg-white text-black" style={{ boxShadow: `-3px 0 ${APP.cyan}, 3px 0 ${APP.tiktok}` }}><Plus className="size-5" strokeWidth={3} /></span>
        <span className={`${col} opacity-65`}><MessageSquareText className="size-6" />Inbox</span>
        <span className={`${col} opacity-65`}><UserRound className="size-6" />Profile</span>
      </Tabs>
    </div>
  ),

  reels: (item) => (
    <div className="flex h-full flex-col bg-black text-white">
      <Full item={item} end="bottom-0" />
      <Status />
      <div className="relative flex items-center justify-between px-4">
        <span className="flex items-center gap-4 text-xl font-bold"><span className="flex items-center gap-1">Reels<ChevronDown className="size-5" /></span><span className="opacity-60">Friends</span></span>
        <Camera className="size-6" />
      </div>
      <div className="relative mt-auto flex items-end gap-3 px-3.5">
        <div className="min-w-0 flex-1">
          <p className="flex items-center justify-between rounded-full px-5 py-3 text-base font-semibold" style={{ background: APP.instagram }}>{item.button}<ChevronRight className="size-5" /></p>
          <div className="mt-4 flex items-center gap-2.5"><Avatar /><span className="text-base font-semibold leading-tight">yourbrand<span className="block text-xs font-normal">Ad · AI info</span></span></div>
          <p className="mt-2.5 truncate text-sm">{item.caption}</p>
        </div>
        <div className="flex w-10 flex-col items-center gap-6">
          <Heart className="size-7" /><MessageCircle className="size-7 -scale-x-100" /><Repeat2 className="size-7" /><Send className="size-7" /><Ellipsis className="size-6" />
          <Shot src={item.clip.poster} className="size-8 rounded-lg border-2 border-white" />
        </div>
      </div>
      <div className="relative mx-4 mb-7 mt-4 flex h-14 items-center justify-around rounded-full bg-black/60 px-2 backdrop-blur-xl">
        <House className="size-6" /><span className="rounded-full bg-white/20 px-4 py-2"><Clapperboard className="size-6" /></span><Send className="size-6" /><Search className="size-6" /><Avatar className="size-7 text-sm" />
      </div>
    </div>
  ),

  shorts: (item) => (
    <div className="flex h-full flex-col bg-black text-white">
      <Full item={item} />
      <Status />
      <div className="relative flex items-center justify-end gap-6 px-4"><Search className="size-6" /><Camera className="size-6" /><EllipsisVertical className="size-6" /></div>
      <div className="relative mt-auto flex items-end gap-3 px-3 pb-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5"><Avatar /><span className="text-sm font-semibold">@yourbrand</span><span className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-black">Subscribe</span></div>
          <p className="mt-3 text-base leading-snug">{item.caption}</p>
          <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-black/60 p-2.5 backdrop-blur-md">
            <Shot src={item.clip.poster} className="size-11 rounded-lg" />
            <span className="min-w-0 flex-1 text-sm font-semibold leading-tight">Your brand<span className="block truncate text-xs font-normal text-white/75">Sponsored</span></span>
            <span className="rounded-full px-3.5 py-2 text-sm font-semibold text-black" style={{ background: APP.sky }}>{item.button}</span>
          </div>
        </div>
        <div className="flex w-14 flex-col items-center gap-5">
          <span className={col}><ThumbsUp className="size-7" fill="currentColor" />Like</span>
          <span className={col}><ThumbsDown className="size-7" fill="currentColor" />Dislike</span>
          <span className={col}><MessageSquareText className="size-7" />Comment</span>
          <span className={col}><Forward className="size-7" fill="currentColor" />Share</span>
          <span className={col}><Repeat2 className="size-7" />Remix</span>
          <Shot src={item.clip.poster} className="size-10 rounded-lg border border-white/70" />
        </div>
      </div>
      <span className="relative block h-[3px] shrink-0 bg-white/30"><span className="block h-full w-2/5" style={{ background: APP.shorts }} /></span>
      <Tabs>
        <span className={col}><House className="size-6" />Home</span>
        <span className={col}><svg viewBox="0 0 24 24" fill="currentColor" className="size-6"><path d={SHORTS_MARK} /></svg>Shorts</span>
        <span className="flex size-10 items-center justify-center rounded-full bg-white/15"><Plus className="size-6" /></span>
        <span className={col}><TvMinimalPlay className="size-6" />Subscriptions</span>
        <span className={col}><Avatar className="size-6 text-xs" />You</span>
      </Tabs>
    </div>
  ),

  instagram: (item) => (
    <div className="flex h-full flex-col bg-white text-black">
      <Status />
      <div className="flex shrink-0 items-center gap-2.5 px-3.5 pb-2.5 pt-1">
        <span className="rounded-full p-[2.5px]" style={{ background: APP.ring }}><Avatar className="size-10 border-2 border-white text-lg" /></span>
        <span className="flex-1 text-base font-semibold leading-tight">yourbrand<span className="block text-xs font-normal text-black/60">Ad · AI info</span></span>
        <span className="rounded-lg bg-black/[0.07] px-4 py-1.5 text-sm font-semibold">Follow</span><Ellipsis className="size-6" />
      </div>
      <div className="relative aspect-[4/5] shrink-0 overflow-hidden"><AiUgcVideo {...item.clip} label="" className="object-[50%_35%]" /><Mute className="bottom-3 right-3" /></div>
      <p className="flex shrink-0 items-center justify-between px-4 py-3 text-base font-semibold text-white" style={{ background: APP.instagram }}>{item.button}<ChevronRight className="size-5" /></p>
      <div className="flex shrink-0 items-center gap-4 px-4 pt-3.5"><Heart className="size-7" /><MessageCircle className="size-7 -scale-x-100" /><Repeat2 className="size-7" /><Send className="size-7" /><Bookmark className="ml-auto size-7" /></div>
      <p className="shrink-0 px-4 pt-2.5 text-base leading-snug"><b className="font-semibold">yourbrand</b> {item.caption}</p>
      <div className="absolute inset-x-4 bottom-7 flex h-14 items-center justify-around rounded-full border border-black/5 bg-white/80 px-2 shadow-[0_6px_24px_rgb(0_0_0/0.16)] backdrop-blur-xl">
        <span className="rounded-full bg-black/[0.08] px-4 py-2"><House className="size-6" /></span><Clapperboard className="size-6" /><Send className="size-6" /><Search className="size-6" /><Avatar className="size-7 text-sm" />
      </div>
    </div>
  ),

  story: (item) => (
    <div className="flex h-full flex-col bg-black text-white">
      <Status />
      <div className="relative flex-1 overflow-hidden rounded-2xl">
        <div className="absolute inset-0"><AiUgcVideo {...item.clip} label="" /><span className="absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0.45),transparent_20%,transparent_75%,rgb(0_0_0/0.45))]" /></div>
        <div className="relative px-3 pt-2.5">
          <span className="block h-[3px] rounded-full bg-white/35"><span className="block h-full w-1/2 rounded-full bg-white" /></span>
          <div className="mt-3 flex items-center gap-2.5"><Avatar /><span className="flex-1 text-base font-semibold leading-tight">yourbrand<span className="block text-xs font-normal">Ad · AI info</span></span><Ellipsis className="size-6" /><X className="size-7" /></div>
        </div>
        <span className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3 text-base font-semibold text-black"><Link2 className="size-5" />{item.button}</span>
      </div>
      <div className="flex h-[92px] shrink-0 items-start gap-4 px-4 pt-3.5"><span className="flex h-11 flex-1 items-center rounded-full border border-white/40 px-5 text-base text-white/80">Send message</span><Heart className="mt-2 size-7" /><Send className="mt-2 size-7" /></div>
    </div>
  ),

  youtube: (item) => (
    <div className="flex h-full flex-col text-white" style={{ background: APP.ytDark }}>
      <Status />
      <div className="relative aspect-video shrink-0 overflow-hidden bg-black">
        <AiUgcVideo {...item.clip} label="" className="object-[50%_60%]" />
        <span className="absolute bottom-3.5 left-3 rounded bg-black/70 px-2 py-1 text-xs font-medium">Sponsored 1 of 1</span>
        <span className="absolute bottom-3.5 right-3 flex items-center gap-1.5 rounded-full bg-black/70 px-4 py-2 text-sm font-semibold">Skip<SkipForward className="size-4" fill="currentColor" /></span>
        <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white/30"><span className="block h-full w-1/3" style={{ background: APP.ytAd }} /></span>
      </div>
      <div className="flex shrink-0 items-center gap-3 border-b border-white/15 px-3.5 py-3.5"><Avatar className="size-11 text-lg" /><span className="min-w-0 flex-1 text-base font-semibold leading-tight">{item.caption}<span className="mt-0.5 block text-xs font-normal text-white/65">Sponsored · yourbrand.co.uk</span></span><span className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-black" style={{ background: APP.sky }}>{item.button}</span></div>
      <p className="shrink-0 px-3.5 pt-3.5 text-xl font-semibold leading-snug">Evening routine, step by step</p>
      <div className="flex shrink-0 items-center gap-2.5 px-3.5 pt-3.5"><span className="size-9 rounded-full bg-white/25" /><span className="flex-1 text-base font-semibold">Channel</span><span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">Subscribe</span></div>
      <div className="flex shrink-0 gap-2 px-3.5 pt-3.5 text-sm font-medium">{([[ThumbsUp, "Like"], [Forward, "Share"], [Repeat2, "Remix"], [Bookmark, "Save"]] as const).map(([Icon, name]) => <span key={name} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2"><Icon className="size-4" />{name}</span>)}</div>
      <p className="mx-3.5 mt-3.5 shrink-0 rounded-xl bg-white/10 p-3.5 text-sm"><b className="text-base font-semibold">Comments</b><span className="mt-1.5 flex items-center gap-2.5 text-white/70"><span className="size-6 rounded-full bg-white/25" />Add a comment...</span></p>
      <Shot src={item.next} className="mt-4 min-h-0 w-full flex-1 object-[50%_30%]" />
    </div>
  ),

  facebook: (item) => (
    <div className="flex h-full flex-col bg-white text-black">
      <Status />
      <div className="flex shrink-0 items-center gap-5 px-4 pb-2.5"><span className="flex-1 font-sans text-3xl font-bold tracking-tighter" style={{ color: APP.facebook }}>facebook</span><Plus className="size-7" /><Search className="size-6" /><span className="relative"><MessageCircle className="size-7" fill="currentColor" /><Zap className="absolute left-1.5 top-1.5 size-4 text-white" fill="currentColor" /></span></div>
      <div className="flex shrink-0 items-center gap-2.5 border-t-[6px] border-black/10 px-4 pb-2.5 pt-3">
        <Avatar className="size-10" />
        <span className="flex-1 text-base font-semibold leading-tight">Your brand<span className="flex items-center gap-1 text-xs font-normal text-black/60">Sponsored · AI info · <Globe className="size-3" /></span></span>
        <Ellipsis className="size-6" /><X className="size-6" />
      </div>
      <p className="shrink-0 px-4 pb-3 text-base leading-snug">{item.caption}</p>
      <div className="relative aspect-[4/5] shrink-0 overflow-hidden"><AiUgcVideo {...item.clip} label="" className="object-[50%_35%]" /><Mute className="bottom-3 right-3" /></div>
      <div className="flex shrink-0 items-center gap-3 bg-black/5 px-4 py-2.5"><span className="flex-1 text-base font-semibold leading-tight"><span className="block text-xs font-normal text-black/60">yourbrand.co.uk</span>Your product</span><span className="rounded-lg bg-black/10 px-4 py-2 text-base font-semibold">{item.button}</span></div>
      <Tabs className="absolute! inset-x-0 bottom-0 border-t border-black/10 bg-white text-black/60">
        <span className={col} style={{ color: APP.facebook }}><House className="size-6" fill="currentColor" />Home</span>
        <span className={col}><Clapperboard className="size-6" />Reels</span><span className={col}><UsersRound className="size-6" />Friends</span><span className={col}><Store className="size-6" />Marketplace</span><span className={col}><Bell className="size-6" />Alerts</span>
      </Tabs>
    </div>
  ),

  amazon: (item) => (
    <div className="flex h-full flex-col bg-white text-black">
      <div className="shrink-0" style={{ background: "linear-gradient(90deg, #84d9e3, #a5e7cf)" }}>
        <Status />
        <div className="flex items-center gap-3 px-3 pb-3"><ChevronLeft className="size-6" /><span className="flex h-11 flex-1 items-center gap-2.5 rounded-lg bg-white px-3 text-base"><Search className="size-5" /><span className="flex-1">{item.search}</span><ScanLine className="size-5 text-black/55" /><Mic className="size-5 text-black/55" /></span></div>
        <p className="flex items-center gap-1.5 bg-white/45 px-4 py-2 text-sm"><MapPin className="size-4" />Deliver to your address<ChevronDown className="size-4" /></p>
      </div>
      <div className="flex shrink-0 gap-2 border-b border-black/10 px-3 py-2.5 text-sm">{["Filters", "Free delivery", "New", "Brands"].map((t) => <span key={t} className="whitespace-nowrap rounded-lg border border-black/25 px-3 py-1.5">{t}</span>)}</div>
      <div className="shrink-0 px-3 pt-3">
        <div className="flex items-center gap-2.5"><Avatar className="size-11 text-lg" /><p className="flex-1 text-base font-semibold leading-tight">{item.caption}<span className="mt-0.5 block text-sm font-normal" style={{ color: APP.teal }}>Shop Your brand ›</span></p></div>
        <div className="relative mt-3 aspect-video overflow-hidden rounded-lg"><AiUgcVideo {...item.clip} label="" /><Mute className="bottom-2.5 right-2.5" /></div>
        <p className="mt-1.5 text-right text-xs text-black/55">Sponsored</p>
      </div>
      {["Your product, 42 mm, red", "Your product, 46 mm, red"].map((name, i) => (
        <div key={name} className="mt-2 flex shrink-0 gap-3.5 border-t border-black/10 px-3 pt-3">
          <Shot src={item.clip.poster} className="h-[132px] w-[128px] rounded-lg" />
          <span className="flex-1 text-base leading-snug">{name}<span className="mt-1 block text-xl font-semibold">£{i ? "44" : "39"}<span className="align-super text-xs">99</span></span><span className="block text-sm text-black/60">FREE delivery tomorrow</span><span className="mt-2 inline-block rounded-full px-5 py-2 text-sm" style={{ background: APP.basket }}>{item.button}</span></span>
        </div>
      ))}
      <Tabs className="absolute! inset-x-0 bottom-0 border-t border-black/15 bg-white">
        <span className="relative" style={{ color: APP.teal }}><span className="absolute -top-2.5 left-1/2 h-1 w-12 -translate-x-1/2 rounded-b" style={{ background: APP.teal }} /><House className="size-7" /></span><CircleUserRound className="size-7" /><ShoppingCart className="size-7" /><Menu className="size-7" />
      </Tabs>
    </div>
  ),

  google: (item) => (
    <div className="flex h-full flex-col bg-white text-black">
      <Status />
      <div className="flex shrink-0 items-center justify-between px-5">
        <FlaskConical className="size-6 text-black/60" />
        <span className="font-sans text-4xl font-medium tracking-tighter">{[["G", "#4285f4"], ["o", "#ea4335"], ["o", "#fbbc05"], ["g", "#4285f4"], ["l", "#34a853"], ["e", "#ea4335"]].map(([letter, color], i) => <span key={i} style={{ color }}>{letter}</span>)}</span>
        <CircleUserRound className="size-7 text-black/60" />
      </div>
      <div className="mx-4 mb-5 mt-4 flex h-14 shrink-0 items-center gap-3 rounded-full bg-black/5 px-5 text-base text-black/60"><Search className="size-5" /><span className="flex-1">Search</span><Mic className="size-5" /><Camera className="size-5" /></div>
      <div className="mx-4 shrink-0 overflow-hidden rounded-[20px] border border-black/10">
        <div className="relative aspect-square overflow-hidden"><AiUgcVideo {...item.clip} label="" className="object-[50%_25%]" /><Mute className="bottom-3 right-3" /></div>
        <div className="p-4">
          <p className="text-xl font-semibold leading-snug">{item.caption}</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-black/60"><Avatar className="size-6 text-xs" /><span className="flex-1"><b className="font-semibold text-black">Sponsored</b> · Your brand</span><span className="rounded-full border border-black/20 px-4 py-1.5 font-semibold text-black">{item.button}</span></p>
        </div>
      </div>
      <Shot src={item.next} className="mx-4 mt-4 h-[180px] shrink-0 rounded-t-[20px] object-[50%_15%]" />
      <Tabs className="absolute! inset-x-0 bottom-0 border-t border-black/10 bg-white text-black/60">
        <span className={`${col} text-black`}><span className="-mt-1 rounded-full px-4 py-1" style={{ background: "#d3e3fd" }}><Compass className="size-6" /></span>Discover</span><span className={col}><Search className="size-6" />Search</span><span className={col}><Bookmark className="size-6" />Saved</span>
      </Tabs>
    </div>
  ),

  store: (item) => (
    <div className="flex h-full flex-col bg-white text-black">
      <Status />
      <p className="shrink-0 bg-black py-2 text-center text-sm font-medium text-white">Free UK delivery</p>
      <div className="flex shrink-0 items-center gap-4 px-4 py-3.5"><Menu className="size-6" /><Search className="size-6" /><span className="flex-1 text-center font-sans text-lg font-semibold uppercase tracking-widest">Your brand</span><UserRound className="size-6" /><ShoppingBag className="size-6" /></div>
      <div className="relative aspect-square shrink-0 overflow-hidden"><AiUgcVideo {...item.clip} label="" className="object-[50%_85%]" /><Mute className="bottom-3 right-3" /></div>
      <div className="flex shrink-0 justify-center gap-1.5 py-3">{[0, 1, 2, 3].map((i) => <span key={i} className={`size-2 rounded-full ${i ? "bg-black/20" : "bg-black"}`} />)}</div>
      <div className="px-4">
        <p className="flex items-baseline justify-between font-sans text-xl font-semibold">{item.caption}<span className="text-lg font-normal">£24.00</span></p>
        <p className="mt-3.5 rounded-lg bg-black py-3.5 text-center text-base font-semibold text-white">{item.button}</p>
        <p className="mt-2.5 rounded-lg py-3.5 text-center text-base font-semibold text-white" style={{ background: APP.shop }}>Buy with Shop</p>
      </div>
      <div className="absolute inset-x-5 bottom-7 flex items-center gap-2.5">{[<ChevronLeft key="back" className="size-6" />, null, <Ellipsis key="more" className="size-6" />].map((icon, i) => <span key={i} className={`flex h-12 items-center justify-center rounded-full border border-black/5 bg-white/75 shadow-[0_6px_24px_rgb(0_0_0/0.18)] backdrop-blur-xl ${icon ? "w-12" : "flex-1 gap-2 px-4 text-base"}`}>{icon ?? <><span className="flex-1 text-center">yourbrand.co.uk</span><RotateCw className="size-4" /></>}</span>)}</div>
    </div>
  ),
};

const LIGHT = ["instagram", "facebook", "amazon", "google", "store"];

export function PlacementPhone({ item }: { item: Placement }) {
  return (
    <div className="ugc-phone">
      <div className="ugc-phone__screen font-sans">
        {screens[item.app](item)}
        <span className="ugc-phone__island" />
        <span className={`absolute bottom-2 left-1/2 z-10 h-[5px] w-36 -translate-x-1/2 rounded-full ${LIGHT.includes(item.app) ? "bg-black" : "bg-white"}`} />
      </div>
    </div>
  );
}
