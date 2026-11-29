import { MessageSquare } from "lucide-react";

export default function FloatingPillNavbar({ onOpenChat }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 pointer-events-none">
      <nav
        aria-label="Navigasi Utama"
        className="pointer-events-auto max-w-3xl mx-auto h-14 rounded-full glass-floating px-4 sm:px-6 flex items-center justify-between"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center shrink-0 focus:outline-none"
        >
          <img
            src="/logo.png"
            alt="WebFast"
            className="h-8 sm:h-9 w-auto object-contain select-none"
          />
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <button type="button" onClick={() => scrollTo("showcase")} className="hover:text-white transition-colors">
            Showcase
          </button>
          <button type="button" onClick={() => scrollTo("paket")} className="hover:text-white transition-colors">
            Paket Web
          </button>
          <button type="button" onClick={() => scrollTo("visi-misi")} className="hover:text-white transition-colors">
            Visi Misi
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenChat("Konsultasi Pembuatan Website")}
          className="inline-flex items-center gap-2 rounded-full bg-cobalt hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold px-4 py-2 transition active:scale-95"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Chat Admin</span>
        </button>
      </nav>
    </header>
  );
}
