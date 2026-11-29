import { X, MessageCircle, Send, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl, buildTelegramUrl, ADMIN_CONTACTS } from "../lib/contact";

export default function AdminChatModal({ open, topic, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="relative z-10 w-full max-w-md rounded-2xl glass-floating p-6 text-slate-100">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">Pilih Jalur Chat Admin</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Diskusi paket mulai Rp 30.000, fitur custom, atau estimasi langsung dengan admin.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 rounded-xl bg-obsidian/70 border border-sky-400/15 px-3.5 py-2.5 text-xs text-slate-300">
          Topik: <span className="text-sky-300 font-semibold">{topic}</span>
        </div>

        <div className="mt-5 space-y-3">
          <a
            href={buildWhatsAppUrl(topic)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-between w-full rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-400/30 px-4 py-3.5 transition group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-300">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">WhatsApp Admin</div>
                <div className="text-xs text-slate-400">Chat langsung via WhatsApp</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-emerald-300" />
          </a>

          <a
            href={buildTelegramUrl(topic)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-between w-full rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 px-4 py-3.5 transition group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 flex items-center justify-center text-sky-300">
                <Send className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">
                  Telegram (@{ADMIN_CONTACTS.telegramUsername})
                </div>
                <div className="text-xs text-slate-400">Chat langsung via Telegram</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-sky-300" />
          </a>
        </div>
      </div>
    </div>
  );
}
