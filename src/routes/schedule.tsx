import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Calendar, Search, Wifi, CalendarClock, Play,
  LayoutGrid, ChevronDown, SlidersHorizontal
} from "lucide-react";
import { Navbar } from "@/components/uen/Navbar";
import { Footer } from "@/components/uen/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import baseball from "@/assets/event-baseball.jpg";
import lacrosse from "@/assets/event-lacrosse.jpg";
import golf from "@/assets/event-golf.jpg";
import softball from "@/assets/event-softball.jpg";
import awards from "@/assets/event-awards.jpg";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Schedule — Urban Edge Network" },
      { name: "description", content: "Live, upcoming and on-demand UEN collegiate sports events." },
    ],
  }),
  component: SchedulePage,
});

type EventItem = {
  img: string;
  sport: string;
  date: string;
  home?: string;
  away?: string;
  title: string;
  subtitle: string;
  badge?: "LIVE" | "PLAYOFF";
};

const liveEvents: EventItem[] = [
  { img: baseball, sport: "Baseball – Men", date: "May 06 10:45 PM GMT+5", away: "Dallas Christian", home: "Calvary University", title: "Dallas Christian @ Calvary University", subtitle: "NCCAA Central Regional Game 1 at Ozarks", badge: "LIVE" },
];

const upcomingEvents: EventItem[] = [
  { img: baseball, sport: "Baseball – Men", date: "May 07 01:45 AM GMT+5", away: "Ecclesia", home: "Dallas Christian", title: "Ecclesia @ Dallas Christian", subtitle: "NCCAA Central Regional Game 2 at Ozarks — Sooner - College of the Ozarks" },
  { img: baseball, sport: "Baseball – Men", date: "May 07 04:45 AM GMT+5", away: "College of the Ozarks", home: "Arlington Baptist", title: "College of the Ozarks @ Arlington Baptist", subtitle: "NCCAA Central Regional Game 3 at Ozarks — Sooner - College of the Ozarks" },
  { img: baseball, sport: "Baseball", date: "May 08 01:45 AM GMT+5", away: "TBD Visitor", home: "TBD Home", title: "TBD @ TBD", subtitle: "NCCAA Central Regional Game 1 at Ozarks — Sooner - College of the Ozarks" },
  { img: baseball, sport: "Baseball", date: "May 08 04:45 AM GMT+5", away: "TBD Visitor", home: "TBD Home", title: "TBD @ TBD", subtitle: "NCCAA Central Regional Game 2 at Ozarks — Sooner - College of the Ozarks" },
  { img: lacrosse, sport: "Recap Show", date: "May 08 08:00 PM GMT+5", title: "This Week in the KCAC", subtitle: "Weekly Recap Show" },
  { img: lacrosse, sport: "Lacrosse", date: "May 11 07:50 PM GMT+5", title: "2026 NAIA Women's Lacrosse Championship – Quarterfinals", subtitle: "2026 NAIA Women's Lacrosse Championship – Quarterfinals" },
  { img: lacrosse, sport: "Lacrosse", date: "May 11 10:50 PM GMT+5", title: "2026 NAIA Women's Lacrosse Championship – Quarterfinals", subtitle: "2026 NAIA Women's Lacrosse Championship – Quarterfinals" },
  { img: lacrosse, sport: "Lacrosse", date: "May 12 01:50 AM GMT+5", title: "2026 NAIA Women's Lacrosse Championship – Quarterfinals", subtitle: "2026 NAIA Women's Lacrosse Championship – Quarterfinals" },
  { img: lacrosse, sport: "Lacrosse", date: "May 12 04:50 AM GMT+5", title: "2026 NAIA Women's Lacrosse Championship – Quarterfinals", subtitle: "2026 NAIA Women's Lacrosse Championship – Quarterfinals" },
  { img: golf, sport: "Golf", date: "May 12 04:45 PM GMT+5", title: "2026 NAIA Men's Golf National Championship", subtitle: "First Round – TPC Deere Run (Silvis, Ill.)" },
  { img: lacrosse, sport: "Lacrosse", date: "May 12 07:50 PM GMT+5", title: "2026 NAIA Men's Lacrosse Championship – Quarterfinals", subtitle: "2026 NAIA Men's Lacrosse Championship – Quarterfinals" },
  { img: lacrosse, sport: "Lacrosse", date: "May 12 10:50 PM GMT+5", title: "2026 NAIA Men's Lacrosse Championship – Quarterfinals", subtitle: "2026 NAIA Men's Lacrosse Championship – Quarterfinals" },
];

const onDemandEvents: EventItem[] = [
  { img: baseball, sport: "Baseball – Men", date: "May 06 10:45 PM GMT+5", away: "Dallas Christian", home: "Calvary University", title: "Dallas Christian @ Calvary University", subtitle: "NCCAA Central Regional Game 1 at Ozarks — Sooner - College of the Ozarks" },
  { img: awards, sport: "Awards", date: "May 05 05:00 AM GMT+5", title: "Pirate's Choice Awards", subtitle: "Awards Show — Heart - Media" },
  { img: baseball, sport: "Baseball – Men", date: "May 04 02:15 AM GMT+5", title: "No. 1 Texas Wesleyan vs. No. 2 Mid-America Christian", subtitle: "Joe Becker Ballpark – Joplin, Mo. (If Necessary) — Sooner - Central Christian" },
  { img: baseball, sport: "Baseball", date: "May 04 02:15 AM GMT+5", title: "Lewis-Clark State vs British Columbia", subtitle: "CCC Championship — CCC - Lewis-Clark State" },
  { img: softball, sport: "Softball", date: "May 04 01:15 AM GMT+5", title: "Southern Oregon vs College of Idaho", subtitle: "CCC Championship — CCC - Oregon Tech" },
  { img: baseball, sport: "Baseball", date: "May 04 01:00 AM GMT+5", title: "Indiana Tech vs Madonna Baseball", subtitle: "WHAC Baseball Tournament – Game 15 if necessary — Meijer Park" },
  { img: baseball, sport: "Baseball", date: "May 03 11:30 PM GMT+5", title: "WILLIAM WOODS vs MOUNT MERCY Baseball M", subtitle: "Heart Baseball Playoffs — Heart - Media", badge: "PLAYOFF" },
  { img: baseball, sport: "Baseball – Men", date: "May 03 11:00 PM GMT+5", title: "No. 1 Texas Wesleyan vs. No. 2 Mid-America Christian", subtitle: "Joe Becker Ballpark – Joplin, Mo. — Sooner - Central Christian" },
  { img: baseball, sport: "Baseball", date: "May 03 10:45 PM GMT+5", title: "British Columbia vs Bushnell", subtitle: "CCC Championship — CCC - Lewis-Clark State" },
  { img: softball, sport: "Softball", date: "May 03 10:45 PM GMT+5", title: "Oregon Tech vs College of Idaho", subtitle: "CCC Championship — CCC - Oregon Tech" },
  { img: baseball, sport: "Baseball", date: "May 03 09:50 PM GMT+5", title: "Southeastern vs St. Thomas baseball men", subtitle: "Game 10 – Sun Conference Tournament — SC - Ave Maria University" },
  { img: baseball, sport: "Baseball", date: "May 03 09:00 PM GMT+5", title: "Indiana Tech vs Madonna Baseball", subtitle: "WHAC Baseball Tournament – Game 14 — Meijer Park" },
];

const TABS = [
  { id: "All", label: "All", icon: LayoutGrid },
  { id: "Live", label: "Live", icon: Wifi },
  { id: "Upcoming", label: "Upcoming", icon: CalendarClock },
  { id: "On-Demand", label: "On-Demand", icon: Play },
] as const;

type TabId = typeof TABS[number]["id"];

function SchedulePage() {
  const [active, setActive] = useState<TabId>("All");
  const [search, setSearch] = useState("");
  const [shown, setShown] = useState(8);

  useScrollReveal([active, search, shown]);

  const getEvents = () => {
    if (active === "Live") return liveEvents;
    if (active === "Upcoming") return upcomingEvents;
    if (active === "On-Demand") return onDemandEvents;
    return [...liveEvents, ...upcomingEvents, ...onDemandEvents];
  };

  const filtered = getEvents().filter(
    (e) =>
      search === "" ||
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.sport.toLowerCase().includes(search.toLowerCase())
  );

  const visible = filtered.slice(0, shown);

  return (
    <div className="min-h-screen bg-background text-white page-enter">
      <Navbar />

      {/* Animated page header */}
      <div className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid opacity-20" />
        {/* Animated glow blobs */}
        <div className="absolute -left-32 top-0 h-64 w-64 rounded-full bg-uen-gold/10 blur-3xl blob" />
        <div className="absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-uen-red/10 blur-3xl blob" style={{ animationDelay: "4s" }} />

        <div className="relative mx-auto max-w-[1400px] px-6 py-12">
          <div className="animate-fade-in mb-1 text-xs uppercase tracking-[0.3em] text-uen-gold font-semibold">
            Urban Edge Network
          </div>
          <h1
            className="font-display text-6xl tracking-wider md:text-7xl animate-slide-up"
            style={{ animationDelay: "0.05s" }}
          >
            SCHEDULE<span className="text-uen-gold">.</span>
          </h1>
          <p className="mt-2 text-sm text-white/50 animate-fade-in" style={{ animationDelay: "0.15s" }}>
            All collegiate sports events — live, upcoming &amp; on-demand.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 py-8">
        {/* Filter bar — animate in */}
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 focus-within:border-uen-gold focus-within:shadow-[0_0_16px_rgba(245,168,0,0.15)] transition-all duration-300">
            <Calendar className="h-4 w-4 text-white/40 flex-shrink-0" />
            <input
              type="date"
              className="w-full bg-transparent text-sm placeholder:text-white/40 text-white/80 outline-none [color-scheme:dark]"
            />
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 focus-within:border-uen-gold focus-within:shadow-[0_0_16px_rgba(245,168,0,0.15)] transition-all duration-300 col-span-1 sm:col-span-2 lg:col-span-1">
            <Search className="h-4 w-4 text-white/40 flex-shrink-0" />
            <input
              placeholder="Search events..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setShown(8); }}
              className="w-full bg-transparent text-sm placeholder:text-white/40 outline-none"
            />
          </div>
          <FilterSelect placeholder="All Partners" options={["NAIA", "HBCU+", "KCAC", "Sooner Athletic Conference", "Sun Conference", "Heart of America"]} />
          <FilterSelect placeholder="All Genders" options={["Men", "Women", "Co-Ed"]} />
        </div>

        {/* Tabs */}
        <div
          className="mb-8 flex items-center gap-1 rounded-2xl border border-border bg-card/60 p-1.5 w-fit backdrop-blur-sm animate-scale-in"
          style={{ animationDelay: "0.25s" }}
        >
          {TABS.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                id={`tab-${id.toLowerCase().replace(/[^a-z]/g, "-")}`}
                onClick={() => { setActive(id); setShown(8); }}
                className={`relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 btn-press overflow-hidden ${
                  isActive
                    ? "bg-uen-gold text-black shadow-[0_4px_20px_rgba(245,168,0,0.45)]"
                    : "text-white/55 hover:text-white hover:bg-white/6"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
                {id === "Live" && liveEvents.length > 0 && !isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--live)] animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {/* Results header */}
        <div className="mb-6 flex items-center justify-between reveal">
          <div className="flex items-center gap-3">
            {active === "Live" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--live)]/15 border border-[var(--live)]/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--live)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--live)] animate-pulse" />
                LIVE
              </span>
            )}
            <span className="text-sm text-white/50">
              {filtered.length === 0 ? "No events found" : `Total: ${filtered.length}`}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/30 uppercase tracking-wider">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {active}
          </div>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card/40 py-24 text-center reveal-scale">
            <div className="mb-4 grid h-16 w-16 place-items-center rounded-full border border-border bg-card text-white/30 gold-glow">
              <CalendarClock className="h-8 w-8" />
            </div>
            <div className="font-display text-2xl tracking-wide text-white/40">No Events Found</div>
            <p className="mt-2 text-sm text-white/30">Try adjusting your search or filters.</p>
          </div>
        )}

        {/* Event grid */}
        {filtered.length > 0 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 stagger">
              {visible.map((event, i) => (
                <div key={i} className="reveal">
                  <EventCard event={event} />
                </div>
              ))}
            </div>

            {shown < filtered.length && (
              <div className="mt-12 flex justify-center reveal">
                <button
                  id="schedule-show-more"
                  onClick={() => setShown((s) => s + 8)}
                  className="group inline-flex items-center gap-3 rounded-2xl bg-[var(--uen-red)] px-10 py-4 font-display text-lg tracking-widest text-white shadow-[0_10px_40px_-10px_rgba(212,43,43,0.6)] hover:scale-105 hover:shadow-[0_16px_50px_-10px_rgba(212,43,43,0.8)] transition-all duration-300 btn-press"
                >
                  <ChevronDown className="h-5 w-5 group-hover:translate-y-1 transition-transform duration-300" />
                  SHOW MORE ({filtered.length - shown} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}

function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card tilt-card cursor-pointer gradient-border h-full">
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute left-0 right-0 top-0 z-10 bg-[var(--copper)]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
          {event.sport}
        </div>
        {event.badge === "LIVE" && (
          <div className="absolute right-3 top-9 z-10 inline-flex items-center gap-1 rounded-full bg-[var(--live)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white animate-pulse-glow">
            <span className="h-1.5 w-1.5 rounded-full bg-white" /> LIVE
          </div>
        )}
        {event.badge === "PLAYOFF" && (
          <div className="absolute right-3 top-9 z-10 inline-flex items-center gap-1 rounded-full bg-uen-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">
            PLAYOFF
          </div>
        )}
        <img
          src={event.img}
          alt={event.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-115"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        {/* Hover play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-uen-gold/90 text-black shadow-[0_0_30px_rgba(245,168,0,0.7)] scale-75 group-hover:scale-100 transition-transform duration-400">
            <Play className="h-6 w-6 fill-black" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-3 py-1.5 text-[11px] tracking-wider text-uen-gold backdrop-blur-sm">
          {event.date}
        </div>
      </div>

      <div className="p-4 space-y-2">
        {event.away && event.home && (
          <div className="flex items-center gap-2 text-xs text-white/55">
            <span className="truncate">{event.away}</span>
            <span className="text-uen-gold font-bold shrink-0">@</span>
            <span className="truncate">{event.home}</span>
          </div>
        )}
        <h3 className="font-display text-base leading-tight tracking-wide line-clamp-2 group-hover:text-uen-gold transition-colors duration-300">
          {event.title}
        </h3>
        <p className="text-xs text-white/45 line-clamp-2">{event.subtitle}</p>
      </div>
    </article>
  );
}

function FilterSelect({ placeholder, options }: { placeholder: string; options: string[] }) {
  return (
    <select className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-white/70 outline-none focus:border-uen-gold focus:shadow-[0_0_16px_rgba(245,168,0,0.15)] transition-all duration-300 cursor-pointer">
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}
