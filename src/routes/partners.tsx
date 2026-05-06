import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/uen/Navbar";
import { Footer } from "@/components/uen/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Trophy, Users, Globe, Tv, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partners — Urban Edge Network" },
      { name: "description", content: "UEN's strategic partners: elite collegiate conferences, institutions, and media brands." },
    ],
  }),
  component: PartnersPage,
});

type Partner = {
  name: string;
  category: string;
  icon: "trophy" | "users" | "globe" | "tv";
  description: string;
};

const partners: Partner[] = [
  { name: "NAIA", category: "Governing Body", icon: "trophy", description: "National Association of Intercollegiate Athletics — governing 83,000+ student-athletes across 250+ institutions." },
  { name: "NAIA Championships", category: "Championships", icon: "trophy", description: "Official broadcaster of NAIA national championship events across all sports disciplines." },
  { name: "American Midwest Conference", category: "Conference", icon: "globe", description: "Collegiate conference providing streaming rights and live event coverage for member schools." },
  { name: "Aquinas College", category: "Institution", icon: "users", description: "Catholic liberal arts college and proud NAIA member institution in Grand Rapids, Michigan." },
  { name: "Cascade Collegiate Conference", category: "Conference", icon: "globe", description: "Pacific Northwest collegiate conference delivering diverse sports programming to fans." },
  { name: "CSMG Esports", category: "Esports", icon: "tv", description: "Collegiate sports media group specializing in esports production and live broadcast solutions." },
  { name: "HBCU Athletic Conference", category: "Conference", icon: "globe", description: "Premier HBCU athletic conference representing the rich legacy of historic Black colleges." },
  { name: "HBCU Legends", category: "Media", icon: "tv", description: "Celebrating the legends and enduring legacy of HBCU sports culture across generations." },
  { name: "HBCU+", category: "Media", icon: "tv", description: "Premium content platform dedicated to HBCU sports, culture, and entertainment storytelling." },
  { name: "Heart of America Athletic Conference", category: "Conference", icon: "globe", description: "Kansas City-based NAIA conference spanning 10+ member institutions across the Midwest." },
  { name: "High School Basketball Holiday Classics", category: "Events", icon: "trophy", description: "Premier high school basketball tournaments broadcast live on UEN nationwide." },
  { name: "Indiana Wesleyan University", category: "Institution", icon: "users", description: "NAIA powerhouse with championship programs across baseball, basketball, and track." },
  { name: "Kansas Collegiate Athletic Conference", category: "Conference", icon: "globe", description: "KCAC — delivering competitive NAIA athletics from the heart of the Sunflower State." },
  { name: "Mid-South Conference Championships", category: "Championships", icon: "trophy", description: "Annual championship events spanning football, basketball, softball, and track & field." },
  { name: "NAIA SB", category: "Media", icon: "tv", description: "NAIA Sports Broadcasting — dedicated sports media production and distribution arm." },
  { name: "Sooner Athletic Conference", category: "Conference", icon: "globe", description: "Oklahoma-based NAIA conference with premier baseball, softball, and basketball coverage." },
  { name: "Sophie Cunningham Classic", category: "Events", icon: "trophy", description: "Prestigious women's basketball classic honoring WNBA star Sophie Cunningham." },
  { name: "Southern States Athletic Conference", category: "Conference", icon: "globe", description: "SSAC — Gulf Coast NAIA conference delivering championship-level sports entertainment." },
  { name: "Sun Conference", category: "Conference", icon: "globe", description: "Florida-based NAIA conference featuring top-tier athletics and fierce competition." },
  { name: "Texas Legends Basketball", category: "Basketball", icon: "tv", description: "NBA G League affiliate bringing professional basketball action to North Texas fans." },
  { name: "USC Salkehatchie", category: "Institution", icon: "users", description: "University of South Carolina two-year campus with championship-caliber athletics." },
];

const iconMap = {
  trophy: Trophy,
  users: Users,
  globe: Globe,
  tv: Tv,
};

const ALL_CATEGORIES = ["All", ...Array.from(new Set(partners.map((p) => p.category))).sort()];

function PartnersPage() {
  const [filter, setFilter] = useState("All");
  useScrollReveal([filter]);

  const filtered = filter === "All" ? partners : partners.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-background text-white page-enter">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-uen-gold/8 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-grid opacity-20" />
        </div>
        {/* Animated blobs */}
        <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-uen-gold/8 blur-3xl blob" />
        <div className="absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-uen-blue/12 blur-3xl blob" style={{ animationDelay: "3s" }} />

        <div className="relative mx-auto max-w-[1400px] px-6 py-24 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-uen-gold/40 bg-uen-gold/10 px-5 py-1.5 text-xs uppercase tracking-[0.3em] text-uen-gold animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-uen-gold animate-pulse" />
            Network Excellence
          </div>
          <h1 className="font-display text-6xl tracking-tight md:text-8xl animate-slide-up" style={{ animationDelay: "0.05s" }}>
            OUR <span className="text-gradient-gold">PARTNERS</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-white/60 animate-fade-in" style={{ animationDelay: "0.15s" }}>
            We collaborate with elite collegiate conferences, institutions, and media brands to deliver the best in sports and culture — free for every fan.
          </p>

          {/* Stats */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-10 animate-fade-in" style={{ animationDelay: "0.25s" }}>
            {[
              { value: "21", label: "Partners" },
              { value: "2,000+", label: "Live Events" },
              { value: "83k+", label: "Student Athletes" },
            ].map((s, i) => (
              <div key={s.label} className="flex flex-col items-center gap-1 reveal-scale" style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="font-display text-4xl text-uen-gold gold-glow">{s.value}</span>
                <span className="text-xs uppercase tracking-widest text-white/45">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1400px] px-6 py-16 pb-24">
        {/* Category filter */}
        <div className="mb-10 flex flex-wrap items-center gap-2 reveal">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`partner-filter-${cat.toLowerCase().replace(/[^a-z]/g, "-")}`}
              onClick={() => setFilter(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 btn-press ${
                filter === cat
                  ? "border-uen-gold bg-uen-gold/15 text-uen-gold shadow-[0_0_16px_rgba(245,168,0,0.3)]"
                  : "border-border bg-card text-white/55 hover:border-uen-gold/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-sm text-white/30">{filtered.length} partners</span>
        </div>

        {/* Partner grid */}
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 stagger">
          {filtered.map((partner, index) => {
            const Icon = iconMap[partner.icon];
            return (
              <div
                key={partner.name}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-7 tilt-card cursor-pointer reveal gradient-border"
              >
                {/* Background glow */}
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-uen-gold/5 blur-3xl transition-all duration-500 group-hover:bg-uen-gold/15 group-hover:blur-2xl" />

                <div className="relative flex flex-col gap-5">
                  <div className="flex items-start justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-xl border border-border bg-background transition-all duration-300 group-hover:border-uen-gold/60 group-hover:shadow-[0_0_24px_rgba(245,168,0,0.25)]">
                      <Icon className="h-7 w-7 text-uen-gold transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-white/35 mt-1">
                      {partner.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg leading-tight tracking-wide transition-colors duration-300 group-hover:text-uen-gold">
                      {partner.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/48 line-clamp-3">{partner.description}</p>
                  </div>

                  <div className="h-px w-0 bg-gradient-to-r from-uen-gold to-transparent transition-all duration-500 group-hover:w-full" />
                </div>

                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-60 transition-opacity duration-300">
                  <ExternalLink className="h-3.5 w-3.5 text-uen-gold" />
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
