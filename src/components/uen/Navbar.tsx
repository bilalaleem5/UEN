import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Home } from "lucide-react";
import logo from "@/assets/uen-logo.png";

const links = [
  { label: "HOME", to: "/", icon: Home },
  { label: "SCHEDULE", to: "/schedule", icon: null },
  { label: "PARTNERS", to: "/partners", icon: null },
  { label: "ABOUT", to: "/about", icon: null },
  { label: "SUPPORT", to: "/support", icon: null },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-border/80 bg-background/90 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "border-b border-border/40 bg-background/60 backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" id="nav-logo">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-uen-gold/20 blur-md transition-all duration-300 group-hover:bg-uen-gold/40 group-hover:blur-lg" />
              <img
                src={logo}
                alt="UEN logo"
                width={40}
                height={40}
                className="relative h-10 w-10 drop-shadow-[0_4px_12px_rgba(245,168,0,0.4)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
              />
            </div>
            <span className="font-display text-2xl tracking-widest text-white transition-colors duration-300 group-hover:text-uen-gold">
              UEN
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => {
              const isActive =
                l.to === "/"
                  ? currentPath === "/"
                  : currentPath.startsWith(l.to);
              return (
                <Link
                  key={l.label}
                  to={l.to}
                  id={`nav-${l.label.toLowerCase()}`}
                  className={`relative flex items-center gap-1.5 px-4 py-2 rounded-lg font-display text-sm tracking-[0.18em] transition-all duration-300 group ${
                    isActive
                      ? "text-uen-gold bg-uen-gold/10"
                      : "text-white/75 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {l.icon && <l.icon className="h-3.5 w-3.5" />}
                  {l.label}
                  {/* Active underline */}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-uen-gold transition-all duration-300 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Store badges + mobile toggle */}
          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-2">
              <StoreBadge store="google" />
              <StoreBadge store="apple" />
            </div>
            {/* Mobile menu button */}
            <button
              id="nav-mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden grid h-10 w-10 place-items-center rounded-lg border border-border bg-card text-white hover:border-uen-gold hover:text-uen-gold transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? "max-h-96 border-t border-border/60" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col gap-1 px-4 py-4 bg-background/95 backdrop-blur-xl">
            {links.map((l, i) => {
              const isActive =
                l.to === "/"
                  ? currentPath === "/"
                  : currentPath.startsWith(l.to);
              return (
                <Link
                  key={l.label}
                  to={l.to}
                  id={`nav-mobile-${l.label.toLowerCase()}`}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 font-display text-sm tracking-[0.18em] transition-all duration-200 ${
                    isActive
                      ? "bg-uen-gold/15 text-uen-gold border border-uen-gold/30"
                      : "text-white/70 hover:bg-white/5 hover:text-white border border-transparent"
                  }`}
                  style={{ transitionDelay: mobileOpen ? `${i * 40}ms` : "0ms" }}
                >
                  {l.icon && <l.icon className="h-4 w-4" />}
                  {l.label}
                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-uen-gold" />
                  )}
                </Link>
              );
            })}
            {/* Store badges in mobile */}
            <div className="mt-3 flex gap-2 px-1">
              <StoreBadge store="google" />
              <StoreBadge store="apple" />
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}

export function StoreBadge({ store }: { store: "google" | "apple" }) {
  const isApple = store === "apple";
  return (
    <a
      href="#"
      id={`store-badge-${store}`}
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-white hover:border-uen-gold hover:shadow-[0_0_12px_rgba(245,168,0,0.2)] transition-all duration-300 btn-press"
    >
      <span className="text-uen-gold text-sm">{isApple ? "" : "▶"}</span>
      <div className="leading-tight text-left">
        <div className="text-[9px] uppercase tracking-wider text-white/60">
          {isApple ? "Download on the" : "GET IT ON"}
        </div>
        <div className="text-xs font-semibold">{isApple ? "App Store" : "Google Play"}</div>
      </div>
    </a>
  );
}
