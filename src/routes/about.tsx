import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/uen/Navbar";
import { Footer } from "@/components/uen/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Play, Tv, Users, Globe, ArrowRight, Zap } from "lucide-react";
import hardy from "@/assets/hardy-pelt.jpg";
import todd from "@/assets/todd-brown.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Urban Edge Network" },
      { name: "description", content: "Urban Edge Network reimagines how underrepresented voices are seen, heard, and monetized in the digital media space." },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: "2,000+", label: "Live Events/Year" },
  { value: "83k+", label: "Student Athletes" },
  { value: "250+", label: "Institutions" },
  { value: "5yr", label: "ReachTV Deal" },
];

const pillars = [
  { icon: Tv, title: "Live & On-Demand", body: "Hundreds to thousands of live sports events annually, plus original cultural content, podcasts, and shows — all free, no paywalls." },
  { icon: Globe, title: "Official Streaming Partner", body: "UEN is the Official Streaming Partner of the American Midwest Conference, powering WatchAMC.com with seamless live and on-demand access." },
  { icon: Users, title: "HBCU First", body: "A five-year agreement with ReachTV brings HBCU sports to thousands of airport gates, hotel networks, and screens across North America." },
  { icon: Play, title: "Ad-Tech & Innovation", body: "Advanced ad tech, deeper audience segmentation, interactive viewing, and enhanced content creation drive meaningful engagement and monetization." },
];

function AboutPage() {
  useScrollReveal([]);

  return (
    <div className="min-h-screen bg-background text-white page-enter">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-uen-gold/6 via-transparent to-uen-blue/5" />
          <div className="absolute inset-0 bg-grid opacity-20" />
        </div>
        {/* Animated blobs */}
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-uen-gold/8 blur-3xl blob" />
        <div className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-uen-blue/10 blur-3xl blob" style={{ animationDelay: "4s" }} />

        <div className="relative mx-auto max-w-[1400px] px-6 py-24 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-uen-gold/40 bg-uen-gold/10 px-5 py-1.5 text-xs uppercase tracking-[0.3em] text-uen-gold animate-fade-in">
            <Zap className="h-3 w-3" />
            Our Story
          </div>
          <h1 className="font-display text-6xl tracking-tight md:text-8xl animate-slide-up" style={{ animationDelay: "0.05s" }}>
            ABOUT <span className="text-gradient-gold">UEN</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/60 animate-fade-in" style={{ animationDelay: "0.18s" }}>
            Urban Edge Network reimagines how underrepresented voices — especially those tied to HBCUs, NAIA institutions, and the NBA G League — are seen, heard, and monetized in the digital media space.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <div className="border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="mx-auto max-w-[1400px] px-6 py-6">
          <div className="grid grid-cols-2 divide-x divide-border md:grid-cols-4 stagger">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1 px-6 py-4 text-center reveal-scale">
                <span className="font-display text-4xl text-uen-gold gold-glow">{s.value}</span>
                <span className="text-xs uppercase tracking-widest text-white/45">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1400px] px-6 py-20">
        {/* Founders section */}
        <div className="mb-3 text-xs uppercase tracking-[0.3em] text-uen-gold font-semibold reveal">Leadership</div>
        <h2 className="font-display text-4xl tracking-wide md:text-5xl reveal">
          MEET THE <span className="text-gradient-gold">FOUNDERS</span>
        </h2>

        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_400px] lg:gap-16">
          {/* Bio text */}
          <div className="space-y-6 text-[15px] leading-[1.9] text-white/65 reveal-left">
            <p>
              Urban Edge Network (UEN) was born out of a bold vision: to reimagine how underrepresented voices are seen, heard, and monetized in the digital media space. Co-founded by <strong className="text-white font-semibold">Hardy L. Pelt</strong> (Founding Member &amp; Chief Revenue Officer) and <strong className="text-white font-semibold">Todd F. Brown</strong> (President), UEN leverages advanced streaming, ad-tech, and content distribution capabilities to deliver premium live and on-demand sports, culture, and entertainment programming to audiences across devices.
            </p>
            <p>
              Hardy Pelt's journey from sports media sales and operations roles to building a digital broadcasting platform was rooted in a deep commitment to equitable opportunity and representation. Meanwhile, Todd Brown brings decades of media leadership across legacy and emerging platforms — together, their combined experiences laid the foundation for UEN's mission.
            </p>
            <a
              href="#what-we-do"
              className="inline-flex items-center gap-2 text-sm font-semibold text-uen-gold hover:gap-4 transition-all duration-300 group"
            >
              Read what we do
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Leader cards */}
          <div className="grid grid-cols-2 gap-5 reveal-right">
            <LeaderCard img={hardy} name="Hardy L. Pelt" role="Founding Member / Chief Revenue Officer" />
            <LeaderCard img={todd} name="Todd F. Brown, PMP" role="President" />
          </div>
        </div>

        {/* Divider */}
        <div className="my-24 flex items-center gap-6 reveal">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
          <span className="inline-block h-3 w-3 rotate-45 bg-uen-gold shadow-[0_0_16px_rgba(245,168,0,0.6)]" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
        </div>

        {/* What we do */}
        <div id="what-we-do">
          <div className="mb-3 text-xs uppercase tracking-[0.3em] text-uen-gold font-semibold reveal">Mission</div>
          <h2 className="font-display text-4xl tracking-wide md:text-5xl reveal">
            WHAT DO <span className="text-gradient-gold">WE DO?</span>
          </h2>
          <p className="mt-6 max-w-3xl text-[15px] leading-[1.9] text-white/65 reveal">
            UEN produces and distributes hundreds to thousands of live sports events annually, along with original cultural content, podcasts, and shows that reflect the vibrancy and legacy of Black institutions. We've secured strategic media partnerships — including being the Official Streaming Partner of the American Midwest Conference (AMC), launching WatchAMC.com, and a five-year agreement with ReachTV to bring HBCU sports to thousands of airport gates and hotel networks across North America.
          </p>
        </div>

        {/* Pillars grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 stagger">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="group rounded-2xl border border-border bg-card/60 p-7 tilt-card gradient-border reveal">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-uen-gold/30 bg-uen-gold/10 transition-all duration-300 group-hover:bg-uen-gold/25 group-hover:shadow-[0_0_20px_rgba(245,168,0,0.25)]">
                  <Icon className="h-6 w-6 text-uen-gold transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="font-display text-lg tracking-wide transition-colors duration-300 group-hover:text-uen-gold">{p.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-white/50">{p.body}</p>
                <div className="mt-4 h-px w-0 bg-gradient-to-r from-uen-gold to-transparent transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

        {/* Closing statement */}
        <div className="mt-24 rounded-3xl border border-uen-gold/25 bg-gradient-to-br from-uen-gold/8 via-transparent to-uen-blue/5 p-10 md:p-16 text-center reveal-scale border-glow">
          <div className="mx-auto max-w-2xl">
            <span className="mb-6 inline-block h-3 w-3 rotate-45 bg-uen-gold shadow-[0_0_20px_rgba(245,168,0,0.8)]" />
            <blockquote className="font-display text-2xl leading-relaxed tracking-wide md:text-4xl">
              "UEN is more than a network —<br />it's a <span className="text-gradient-gold">movement</span>."
            </blockquote>
            <p className="mt-8 text-sm leading-relaxed text-white/50">
              We exist to lift up institutions, athletes, creators, and fans who have historically been overlooked, and to build a sustainable media ecosystem where culture, commerce, and community thrive side by side.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function LeaderCard({ img, name, role }: { img: string; name: string; role: string }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card tilt-card cursor-pointer">
      <div className="relative overflow-hidden">
        <img
          src={img}
          alt={name}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        {/* Shimmer overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-uen-gold/10 to-transparent" />
      </div>
      <div className="p-4 text-center">
        <div className="font-display text-base tracking-wide leading-tight group-hover:text-uen-gold transition-colors duration-300">{name}</div>
        <div className="mt-1 text-[11px] text-white/45 leading-snug">{role}</div>
        <div className="mx-auto mt-3 h-px w-0 bg-gradient-to-r from-transparent via-uen-gold to-transparent transition-all duration-500 group-hover:w-4/5" />
      </div>
    </div>
  );
}
