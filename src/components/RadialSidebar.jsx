import { useState } from "react";
import { Compass, X, Layers, Tag, Info, MessageCircle } from "lucide-react";

export default function RadialSidebar({ onOpenChat }) {
  const [open, setOpen] = useState(false);

  const items = [
    {
      label: "Showcase",
      icon: Layers,
      angle: -175,
      action: () => document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Paket Rp 30rb",
      icon: Tag,
      angle: -145,
      action: () => document.getElementById("paket")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Visi Misi",
      icon: Info,
      angle: -115,
      action: () => document.getElementById("visi-misi")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Chat Admin",
      icon: MessageCircle,
      angle: -85,
      action: () => onOpenChat("Tanya Paket WebFast"),
    },
  ];

  const radius = 104;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/45 backdrop-blur-[2px] -z-10"
        />
      )}

      <div className="relative w-14 h-14 flex items-center justify-center">
        {items.map((item, idx) => {
          const rad = (item.angle * Math.PI) / 180;
          const x = open ? Math.cos(rad) * radius : 0;
          const y = open ? Math.sin(rad) * radius : 0;
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setOpen(false);
                item.action();
              }}
              style={{
                transform: `translate3d(${x}px, ${y}px, 0) scale(${open ? 1 : 0.4})`,
                opacity: open ? 1 : 0,
                transitionDelay: open ? `${idx * 35}ms` : "0ms",
                pointerEvents: open ? "auto" : "none",
              }}
              className="group absolute w-11 h-11 rounded-full glass-floating flex items-center justify-center text-sky-300 hover:text-white transition-all duration-300 ease-out"
              aria-label={item.label}
            >
              <Icon className="w-4 h-4" />
              <span className="pointer-events-none absolute right-13 whitespace-nowrap rounded-lg bg-chrome border border-sky-400/20 px-2.5 py-1 text-xs font-medium text-slate-100 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.label}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Menu Navigasi Cepat"
          className="relative w-14 h-14 rounded-full glass-floating flex items-center justify-center text-white transition-transform duration-300 active:scale-95"
        >
          {open ? (
            <X className="w-5 h-5 text-sky-300" />
          ) : (
            <Compass className="w-5 h-5 text-sky-300" />
          )}
        </button>
      </div>
    </div>
  );
}
