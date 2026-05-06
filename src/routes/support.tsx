import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search, Lightbulb, UserCog, Layers, FileText,
  ChevronRight, Mail, MessageCircle, Phone, ArrowRight, Shield
} from "lucide-react";
import { Navbar } from "@/components/uen/Navbar";
import { Footer } from "@/components/uen/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import logo from "@/assets/uen-logo.png";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support — Urban Edge Network" },
      { name: "description", content: "How can we help? Browse the UEN knowledge base, submit a ticket, or contact our team." },
    ],
  }),
  component: SupportPage,
});

const articles = [
  { title: "How Do I Cast the Video to My TV?", date: "Modified on Wed, 23 Apr, 2025 at 7:53 PM", views: 1240 },
  { title: "What Devices Can I Watch the Service On?", date: "Modified on Wed, 23 Apr, 2025 at 7:52 PM", views: 987 },
  { title: "What Kind of Internet Connection Do I Need?", date: "Modified on Wed, 23 Apr, 2025 at 7:51 PM", views: 754 },
  { title: "How Do I Submit a Support Ticket?", date: "Modified on Wed, 23 Apr, 2025 at 7:50 PM", views: 612 },
  { title: "How Do I Create an Account?", date: "Modified on Tue, 22 Apr, 2025 at 3:10 PM", views: 543 },
  { title: "Why Can't I Find a Specific Event?", date: "Modified on Mon, 21 Apr, 2025 at 11:00 AM", views: 491 },
];

const actionCards = [
  { icon: Lightbulb, title: "Browse Articles", desc: "Explore how-to guides and best practices from our knowledge base.", cta: "View Knowledge Base" },
  { icon: UserCog, title: "Submit a Ticket", desc: "Describe your issue by filling out the support ticket form and our team will respond.", cta: "Open a Ticket" },
];

const kbCategories = [
  { icon: Layers, title: "FAQs", desc: "Frequently asked questions" },
  { icon: Lightbulb, title: "Getting Started", desc: "New to UEN? Start here" },
  { icon: UserCog, title: "Account", desc: "Manage your account settings" },
  { icon: Shield, title: "Technical Issues", desc: "Streaming & device help" },
];

const contactChannels = [
  { icon: Mail, title: "Email Support", info: "support@urbanedgenetwork.net", cta: "Send Email" },
  { icon: MessageCircle, title: "Live Chat", info: "Available Mon–Fri, 9AM–6PM EST", cta: "Start Chat" },
  { icon: Phone, title: "Phone", info: "+1 (800) UEN-SPORT", cta: "Call Us" },
];

const subNavLinks = ["Home", "Knowledge base", "Submit a ticket", "Login", "Sign up"] as const;

function SupportPage() {
  const [activeSubNav, setActiveSubNav] = useState("Home");
  const [searchQuery, setSearchQuery] = useState("");
  useScrollReveal([searchQuery]);

  const filteredArticles = articles.filter(
    (a) => searchQuery === "" || a.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background text-white page-enter">
      {/* Main site navbar — always present */}
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0D2137] via-[#081a2e] to-background py-24">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        {/* Animated glow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full bg-uen-gold/5 blur-3xl blob" />

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-1.5 text-xs uppercase tracking-[0.3em] text-white/60 animate-fade-in">
            <Shield className="h-3 w-3 text-uen-gold" />
            UEN Support Center
          </div>
          <h1 className="font-display text-5xl tracking-wide md:text-7xl animate-slide-up" style={{ animationDelay: "0.05s" }}>
            HI, HOW CAN WE <span className="text-gradient-gold">HELP?</span>
          </h1>

          {/* Search */}
          <div
            className="mt-10 flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 px-5 py-4 backdrop-blur-md focus-within:border-uen-gold focus-within:bg-white/8 focus-within:shadow-[0_0_30px_rgba(245,168,0,0.15)] transition-all duration-400 animate-fade-in"
            style={{ animationDelay: "0.15s" }}
          >
            <Search className="h-5 w-5 flex-shrink-0 text-uen-gold" />
            <input
              id="support-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, or keywords..."
              className="w-full bg-transparent text-base placeholder:text-white/35 outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-white/30 hover:text-white transition-colors text-lg leading-none"
              >
                ×
              </button>
            )}
          </div>
          <p className="mt-4 text-sm text-white/35 animate-fade-in" style={{ animationDelay: "0.25s" }}>
            Popular: <span className="text-white/55">cast to TV</span> · <span className="text-white/55">supported devices</span> · <span className="text-white/55">internet speed</span> · <span className="text-white/55">account setup</span>
          </p>
        </div>
      </section>

      {/* Support sub-navbar */}
      <nav className="sticky top-16 z-40 border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-2 px-6 py-2.5">
          <div className="flex items-center gap-2.5 mr-auto">
            <img src={logo} alt="UEN" width={26} height={26} className="h-6 w-6" />
            <span className="text-xs text-white/45 font-medium">urbanedgenetwork.net</span>
          </div>
          <div className="flex items-center gap-1 text-sm">
            {subNavLinks.map((t) => (
              <button
                key={t}
                id={`support-subnav-${t.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setActiveSubNav(t)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                  activeSubNav === t
                    ? "bg-uen-gold/15 text-uen-gold border border-uen-gold/30"
                    : "text-white/55 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-[1100px] px-6 py-16 pb-24">
        {/* Action cards */}
        <div className="grid gap-5 md:grid-cols-2 stagger">
          {actionCards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="group flex flex-col items-center gap-5 rounded-2xl border border-border bg-card p-10 tilt-card text-center cursor-pointer gradient-border reveal-scale"
              >
                <div className="grid h-16 w-16 place-items-center rounded-2xl border border-uen-gold/30 bg-uen-gold/10 text-uen-gold transition-all duration-300 group-hover:bg-uen-gold/22 group-hover:shadow-[0_0_28px_rgba(245,168,0,0.3)]">
                  <Icon className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div>
                  <h3 className="font-display text-2xl tracking-wide group-hover:text-uen-gold transition-colors duration-300">{c.title}</h3>
                  <p className="mt-2 max-w-xs text-sm text-white/50">{c.desc}</p>
                </div>
                <button className="mt-1 inline-flex items-center gap-2 rounded-xl border border-uen-gold/40 bg-uen-gold/10 px-5 py-2 text-sm font-semibold text-uen-gold hover:bg-uen-gold/22 hover:shadow-[0_0_16px_rgba(245,168,0,0.25)] transition-all duration-300 btn-press">
                  {c.cta} <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <div className="my-16 flex items-center gap-6 reveal">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
          <span className="inline-block h-3 w-3 rotate-45 bg-uen-gold shadow-[0_0_16px_rgba(245,168,0,0.6)]" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
        </div>

        {/* Knowledge base */}
        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="mb-1 text-xs uppercase tracking-[0.3em] text-uen-gold font-semibold reveal">Resources</div>
              <h2 className="font-display text-3xl tracking-wide reveal">KNOWLEDGE BASE</h2>
            </div>
            <a href="#" className="inline-flex items-center gap-1.5 text-sm text-uen-gold hover:gap-3 transition-all duration-300 font-medium reveal">
              View all <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 stagger">
            {kbCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="group flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-7 tilt-card text-center cursor-pointer gradient-border reveal"
                >
                  <div className="grid h-14 w-14 place-items-center rounded-xl border border-border bg-background transition-all duration-300 group-hover:border-uen-gold/60 group-hover:shadow-[0_0_20px_rgba(245,168,0,0.2)]">
                    <Icon className="h-7 w-7 text-uen-gold transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div>
                    <div className="font-display text-lg tracking-wide transition-colors duration-300 group-hover:text-uen-gold">{cat.title}</div>
                    <p className="mt-1 text-xs text-white/45">{cat.desc}</p>
                  </div>
                  <div className="h-px w-0 bg-gradient-to-r from-uen-gold to-transparent transition-all duration-500 group-hover:w-full" />
                </div>
              );
            })}
          </div>
        </section>

        {/* Most popular articles */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl tracking-wide reveal">MOST POPULAR ARTICLES</h2>
            <a href="#" className="inline-flex items-center gap-1.5 text-sm text-uen-gold hover:gap-3 transition-all duration-300 font-medium reveal">
              View all <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          {filteredArticles.length === 0 && (
            <div className="rounded-xl border border-border bg-card/40 p-10 text-center text-white/40 reveal-scale">
              No articles match your search.
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2 stagger">
            {filteredArticles.map((a) => (
              <a
                key={a.title}
                href="#"
                className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 hover:border-uen-gold/50 hover:shadow-[0_4px_20px_rgba(245,168,0,0.08)] transition-all duration-300 reveal"
              >
                <div className="mt-0.5 grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg border border-border bg-background transition-all duration-300 group-hover:border-uen-gold/60 group-hover:shadow-[0_0_12px_rgba(245,168,0,0.2)]">
                  <FileText className="h-4 w-4 text-uen-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-white transition-colors duration-300 group-hover:text-uen-gold line-clamp-2">{a.title}</div>
                  <div className="mt-1.5 flex items-center gap-3 text-xs text-white/30">
                    <span>{a.date}</span>
                    <span>·</span>
                    <span>{a.views.toLocaleString()} views</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 flex-shrink-0 text-white/15 group-hover:text-uen-gold transition-colors duration-300 mt-0.5" />
              </a>
            ))}
          </div>
        </section>

        {/* Contact channels */}
        <section className="mt-16">
          <div className="mb-6">
            <div className="mb-1 text-xs uppercase tracking-[0.3em] text-uen-gold font-semibold reveal">Contact</div>
            <h2 className="font-display text-2xl tracking-wide reveal">STILL NEED HELP?</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-3 stagger">
            {contactChannels.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="group flex flex-col gap-5 rounded-2xl border border-border bg-card p-7 tilt-card cursor-pointer gradient-border reveal"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background transition-all duration-300 group-hover:border-uen-gold/60 group-hover:shadow-[0_0_20px_rgba(245,168,0,0.25)]">
                    <Icon className="h-5 w-5 text-uen-gold transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div>
                    <div className="font-display text-lg tracking-wide transition-colors duration-300 group-hover:text-uen-gold">{c.title}</div>
                    <div className="mt-1 text-sm text-white/45">{c.info}</div>
                  </div>
                  <button className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-uen-gold hover:gap-4 transition-all duration-300 group/btn">
                    {c.cta}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
