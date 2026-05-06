import { ChevronLeft, ChevronRight, Play, Calendar, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/uen/Navbar";
import { Footer } from "@/components/uen/Footer";
import logo from "@/assets/uen-logo.png";
import heroBg from "@/assets/hero-bg.jpg";
import moment1 from "@/assets/moment-1.jpg";
import golf from "@/assets/event-golf.jpg";
import lacrosse from "@/assets/event-lacrosse.jpg";
import baseball from "@/assets/event-baseball.jpg";
import softball from "@/assets/event-softball.jpg";
import awards from "@/assets/event-awards.jpg";

type Card = { img: string; tag: string; title?: string; subtitle?: string; date: string };

const upcoming: Card[] = [
  { img: golf, tag: "GOLF", title: "2026 NAIA Men's Golf National Championship", subtitle: "First Round – TPC Deere Run (Silvis, IL)", date: "MAY 12 04:45 PM GMT+5" },
  { img: lacrosse, tag: "LACROSSE", title: "2026 NAIA Men's Lacrosse Championship – Quarterfinals", date: "MAY 12 07:50 PM GMT+5" },
  { img: baseball, tag: "BASEBALL – MEN", title: "Dallas Christian @ Calvary University", subtitle: "NCCAA Central Regional Game 1 at Ozarks, Sooner – College of the Ozarks", date: "MAY 06 10:45 PM GMT+5" },
  { img: baseball, tag: "BASEBALL", title: "Ecclesia @ TBD", subtitle: "NCCAA Central Regional Game 2 at Ozarks, Sooner – College of the Ozarks", date: "MAY 07 01:45 AM GMT+5" },
  { img: baseball, tag: "BASEBALL – MEN", title: "College of the Ozarks @ Arlington Baptist", subtitle: "NCCAA Central Regional Game 3 at Ozarks, Sooner – College of the Ozarks", date: "MAY 07 04" },
];

const onDemand: Card[] = [
  { img: awards, tag: "AWARDS", date: "MAY 05 05:00 AM GMT+5" },
  { img: baseball, tag: "BASEBALL – MEN", title: "Championships", date: "MAY 04 02:15 AM GMT+5" },
  { img: baseball, tag: "BASEBALL", title: "2026 Baseball Championship", date: "MAY 04 02:15 AM GMT+5" },
  { img: softball, tag: "SOFTBALL", title: "2026 Softball Championship", date: "MAY 04 01:15 AM GMT+5" },
  { img: baseball, tag: "BASEBALL", date: "MAY 04 01:00 AM GMT+5" },
];

type Brand = { name: string; short: string; logo: string; href: string };

const brands: Brand[] = [
  {
    name: "HBCU+",
    short: "HBCU+",
    logo: "https://logo.clearbit.com/hbcuplus.com",
    href: "https://hbcuplus.com",
  },
  {
    name: "NAIA",
    short: "NAIA",
    logo: "https://logo.clearbit.com/naia.org",
    href: "https://naia.org",
  },
  {
    name: "NAIA Championships",
    short: "CHAMP",
    logo: "https://logo.clearbit.com/naiaathletics.com",
    href: "https://naia.org/championships",
  },
  {
    name: "KCAC",
    short: "KCAC",
    logo: "https://logo.clearbit.com/kcacsports.com",
    href: "https://kcacsports.com",
  },
  {
    name: "Mid-South Conference",
    short: "MSC",
    logo: "https://logo.clearbit.com/mid-southconference.org",
    href: "https://mid-southconference.org",
  },
  {
    name: "NBA G League",
    short: "G LG",
    logo: "https://logo.clearbit.com/gleague.nba.com",
    href: "https://gleague.nba.com",
  },
  {
    name: "Sooner Athletic Conf.",
    short: "SAC",
    logo: "https://logo.clearbit.com/soonerathletic.org",
    href: "https://soonerathletic.org",
  },
  {
    name: "Heart of America",
    short: "HOAAC",
    logo: "https://logo.clearbit.com/heartofamericaconference.com",
    href: "https://heartofamericaconference.com",
  },
  {
    name: "Sun Conference",
    short: "SUN",
    logo: "https://logo.clearbit.com/thesunconference.com",
    href: "https://thesunconference.com",
  },
  {
    name: "Cascade Collegiate",
    short: "CCC",
    logo: "https://logo.clearbit.com/cascadecollegiateconference.com",
    href: "https://cascadecollegiateconference.com",
  },
  {
    name: "Southern States AC",
    short: "SSAC",
    logo: "https://logo.clearbit.com/ssacsports.com",
    href: "https://ssacsports.com",
  },
  {
    name: "Am. Midwest Conf.",
    short: "AMC",
    logo: "https://logo.clearbit.com/theamc.org",
    href: "https://theamc.org",
  },
  {
    name: "Texas Legends",
    short: "TXL",
    logo: "https://logo.clearbit.com/texaslegends.com",
    href: "https://texaslegends.com",
  },
  {
    name: "HBCU Athletic Conf.",
    short: "HBCUAC",
    logo: "https://logo.clearbit.com/hbcuac.org",
    href: "https://hbcuac.org",
  },
  {
    name: "Indiana Wesleyan",
    short: "IWU",
    logo: "https://logo.clearbit.com/indwes.edu",
    href: "https://indwes.edu",
  },
  {
    name: "Aquinas College",
    short: "AQ",
    logo: "https://logo.clearbit.com/aquinas.edu",
    href: "https://aquinas.edu",
  },
  {
    name: "CSMG Esports",
    short: "CSMG",
    logo: "https://logo.clearbit.com/csmgesports.com",
    href: "https://csmgesports.com",
  },
  {
    name: "USC Salkehatchie",
    short: "USCS",
    logo: "https://logo.clearbit.com/uscb.edu",
    href: "https://salkehatchie.sc.edu",
  },
];

export function HomePage() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" width={1920} height={1080} className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
          <div className="absolute inset-0 bg-grid opacity-40" />
        </div>
        <div className="relative mx-auto flex max-w-[1400px] flex-col items-center px-6 py-28 text-center">
          <img src={logo} alt="UEN" width={140} height={140} className="mb-8 h-32 w-32 animate-float drop-shadow-[0_20px_60px_rgba(245,168,0,0.5)]" />
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-uen-gold/40 bg-uen-gold/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-uen-gold">
            <span className="h-2 w-2 rounded-full bg-[var(--live)] animate-pulse-glow" /> Live now on UEN
          </div>
          <h1 className="font-display text-5xl leading-[0.95] tracking-tight md:text-7xl lg:text-[8rem]">
            THE HOME OF <br />
            <span className="text-gradient-gold">COLLEGIATE SPORTS</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/70 md:text-lg">
            Stream 2,000+ live events free. HBCU. NAIA. NBA G League.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button className="group inline-flex items-center gap-2 rounded-md bg-[var(--uen-red)] px-7 py-3 font-display text-lg tracking-widest text-white shadow-[0_10px_30px_-10px_rgba(212,43,43,0.7)] hover:scale-105 transition-transform">
              <Play className="h-5 w-5 fill-white" /> WATCH FREE NOW
            </button>
            <button className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-7 py-3 font-display text-lg tracking-widest text-white hover:border-uen-gold hover:text-uen-gold transition-colors">
              <Calendar className="h-5 w-5" /> VIEW SCHEDULE
            </button>
          </div>
        </div>
      </section>

      {/* MOMENTS */}
      <Section title="MOMENTS">
        <div className="group relative overflow-hidden rounded-2xl border border-border bg-card tilt-card">
          <img src={moment1} alt="Highlight" width={1600} height={900} loading="lazy" className="h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute left-8 top-8 inline-flex items-center gap-2 rounded-full bg-[var(--live)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white animate-pulse-glow">
            <span className="h-2 w-2 rounded-full bg-white" /> LIVE
          </div>
          <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-uen-gold">Featured Moment</div>
              <h3 className="mt-2 font-display text-3xl md:text-5xl">GAME-WINNING DUNK</h3>
            </div>
            <button className="grid h-16 w-16 place-items-center rounded-full bg-uen-gold text-black shadow-[0_0_40px_rgba(245,168,0,0.6)] hover:scale-110 transition-transform">
              <Play className="h-7 w-7 fill-black" />
            </button>
          </div>
        </div>
      </Section>

      {/* UPCOMING */}
      <CardScrollSection title="UPCOMING EVENTS" cards={upcoming} />

      {/* ON-DEMAND */}
      <CardScrollSection title="ON-DEMAND" cards={onDemand} />

      {/* BRANDS – infinite auto-scroll marquee */}
      <section className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-4xl tracking-wider md:text-5xl">
            BRANDS<span className="text-uen-gold">.</span>
          </h2>
          <a
            href="/partners"
            className="text-sm font-medium text-white/60 hover:text-uen-gold transition-colors"
          >
            View All Partners →
          </a>
        </div>

        {/* Marquee track 1 — scroll left */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-4 animate-marquee hover:[animation-play-state:paused]">
            {[...brands, ...brands].map((brand, i) => (
              <BrandCard key={i} brand={brand} />
            ))}
          </div>
        </div>

        {/* Marquee track 2 — scroll right (reverse) */}
        <div className="relative mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div
            className="flex gap-4 animate-marquee hover:[animation-play-state:paused]"
            style={{ animationDirection: "reverse", animationDelay: "-10s" }}
          >
            {[...brands.slice().reverse(), ...brands.slice().reverse()].map((brand, i) => (
              <BrandCard key={i} brand={brand} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Section({ title, actions, children }: { title: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="mb-8 flex items-end justify-between">
        <h2 className="font-display text-4xl tracking-wider md:text-5xl">
          {title}<span className="text-uen-gold">.</span>
        </h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

function ScrollArrows() {
  return (
    <div className="flex items-center gap-3">
      <a href="#" className="text-sm font-medium text-white/70 hover:text-uen-gold">View More Events</a>
      <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:border-uen-gold hover:text-uen-gold"><ChevronLeft className="h-4 w-4" /></button>
      <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:border-uen-gold hover:text-uen-gold"><ChevronRight className="h-4 w-4" /></button>
    </div>
  );
}

function CardScrollSection({ title, cards }: { title: string; cards: Card[] }) {
  return (
    <Section title={title} actions={<ScrollArrows />}>
      <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 snap-x">
        {cards.map((c, i) => (
          <EventCard key={i} card={c} />
        ))}
      </div>
    </Section>
  );
}

export function EventCard({ card }: { card: Card }) {
  return (
    <article className="group min-w-[300px] max-w-[320px] flex-1 snap-start overflow-hidden rounded-xl border border-border bg-card tilt-card">
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute left-0 right-0 top-0 z-10 bg-[var(--copper)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">{card.tag}</div>
        <img src={card.img} alt={card.title || card.tag} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-3 py-1.5 text-[11px] tracking-wider text-uen-gold backdrop-blur-sm">{card.date}</div>
      </div>
      <div className="p-4">
        {card.title && <h3 className="font-display text-lg leading-tight tracking-wide line-clamp-2">{card.title}</h3>}
        {card.subtitle && <p className="mt-2 text-xs text-white/60 line-clamp-2">{card.subtitle}</p>}
      </div>
    </article>
  );
}

function BrandCard({ brand }: { brand: Brand }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={brand.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-w-[150px] flex-col items-center gap-3 rounded-2xl border border-border bg-card/60 p-5 tilt-card hover:border-uen-gold/60 hover:bg-card transition-all duration-300 cursor-pointer relative overflow-hidden flex-shrink-0"
    >
      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-uen-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl" />

      {/* Logo area */}
      <div className="relative flex h-14 w-full items-center justify-center">
        {!imgError ? (
          <img
            src={brand.logo}
            alt={brand.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full max-w-[90%] object-contain transition-all duration-300 group-hover:scale-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
          />
        ) : (
          /* Fallback: show initials in a styled badge */
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-uen-gold/30 bg-uen-gold/10 group-hover:border-uen-gold/60 transition-colors">
            <span className="font-display text-sm text-uen-gold tracking-wider">
              {brand.short}
            </span>
          </div>
        )}
      </div>

      {/* Brand name */}
      <div className="relative text-center">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-white/60 group-hover:text-white/90 transition-colors duration-300 leading-tight">
          {brand.name}
        </span>
        {/* Animated underline */}
        <div className="mx-auto mt-1.5 h-px w-0 bg-uen-gold transition-all duration-400 group-hover:w-full" />
      </div>

      {/* External link icon */}
      <ExternalLink className="absolute right-3 top-3 h-3 w-3 text-uen-gold/0 group-hover:text-uen-gold/50 transition-colors duration-300" />
    </a>
  );
}

