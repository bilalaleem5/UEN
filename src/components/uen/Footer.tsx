import { Instagram, Facebook, Twitter } from "lucide-react";
import logo from "@/assets/uen-logo.png";
import { StoreBadge } from "./Navbar";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[var(--footer)]">
      <div className="mx-auto max-w-[1400px] px-6 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-4">
            <img src={logo} alt="UEN 5 Years" width={120} height={120} loading="lazy" className="h-28 w-28 drop-shadow-[0_8px_24px_rgba(245,168,0,0.35)]" />
            <a
              href="https://www.zetamize.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/50 hover:text-uen-gold transition-colors duration-300 group"
            >
              <span className="inline-block h-3 w-3 rotate-45 bg-uen-gold group-hover:shadow-[0_0_8px_rgba(245,168,0,0.8)] transition-shadow" />
              Powered by <span className="text-uen-gold font-semibold">Zetamize</span>
            </a>
          </div>

          <div className="flex flex-col items-start gap-6 md:items-end">
            <div className="flex items-center gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-white/80 hover:text-uen-gold hover:border-uen-gold transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <StoreBadge store="google" />
              <StoreBadge store="apple" />
            </div>
            <div className="flex flex-col items-start md:items-end gap-2 text-xs text-white/60">
              <div className="flex gap-4">
                <a href="#" className="hover:text-uen-gold">Terms & Conditions</a>
                <span>|</span>
                <a href="#" className="hover:text-uen-gold">Privacy Policy</a>
              </div>
              <div>© 2026 Urban Edge Network. All Rights Reserved.</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
