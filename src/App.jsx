import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { Check, Sliders, ShieldCheck, Globe, Server, RefreshCw } from "lucide-react";
import { supabase } from "./lib/supabase";
import SkeletonHome from "./components/SkeletonHome";
import FloatingPillNavbar from "./components/FloatingPillNavbar";
import RadialSidebar from "./components/RadialSidebar";
import BlockImageSlider from "./components/BlockImageSlider";
import SpotlightGlassCard from "./components/SpotlightGlassCard";
import AdminChatModal from "./components/AdminChatModal";
import AdminPanel from "./components/AdminPanel";

const FALLBACK_SLIDES = [
  {
    id: "default-1",
    title: "Website Siap Pakai Mulai Rp 30.000",
    caption: "Sudah termasuk domain, hosting, SSL aktif, dan garansi revisi.",
    image_url: "https://placehold.co/1280x640/0D131F/38BDF8?text=WebFast+Showcase+01",
    duration_ms: 4500,
  },
  {
    id: "default-2",
    title: "Custom Website Sesuai Kebutuhan",
    caption: "Landing page, portofolio, maupun web interaktif dikerjakan cepat dan rapi.",
    image_url: "https://placehold.co/1280x640/090E1A/60A5FA?text=WebFast+Showcase+02",
    duration_ms: 4500,
  },
];

function HomePage() {
  const [loading, setLoading] = useState(true);
  const [slides, setSlides] = useState([]);
  const [chatState, setChatState] = useState({
    open: false,
    topic: "Paket Website Mulai Rp 30.000",
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function loadSlides() {
      try {
        if (!supabase) {
          if (active) setSlides(FALLBACK_SLIDES);
          return;
        }

        const { data, error } = await supabase
          .from("slider_blocks")
          .select("id, title, caption, image_url, duration_ms")
          .eq("is_active", true)
          .order("sort_order", { ascending: true });

        if (!error && data && data.length > 0 && active) {
          setSlides(data);
        } else if (active) {
          setSlides(FALLBACK_SLIDES);
        }
      } catch {
        if (active) setSlides(FALLBACK_SLIDES);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadSlides();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (loading) return;
    gsap.fromTo(
      ".hero-reveal",
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: "power3.out" }
    );
  }, [loading]);

  const openChat = (topic) => setChatState({ open: true, topic });

  if (loading) {
    return <SkeletonHome />;
  }

  return (
    <div id="top" className="min-h-screen bg-obsidian text-slate-100 relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[680px] h-[420px] rounded-full bg-cobalt/15 blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-[420px] h-[360px] rounded-full bg-ice/10 blur-[140px]" />
      </div>

      <FloatingPillNavbar onOpenChat={openChat} />
      <RadialSidebar onOpenChat={openChat} />

      <main className="relative z-10 max-w-5xl mx-auto px-4 pt-28 pb-28 space-y-16">
        <section id="showcase" className="space-y-6">
          <div className="hero-reveal max-w-2xl space-y-3">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Hadirkan Website Profesional Tanpa Proses Rumit.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              WebFast membantu ide, usaha, dan kreator hadir online dengan pengerjaan cepat, tampilan modern, serta paket siap pakai.
            </p>
          </div>

          <div className="hero-reveal">
            <BlockImageSlider slides={slides} />
          </div>
        </section>

        <section id="paket" className="space-y-6">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Paket Layanan WebFast
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Satu paket utama yang sudah lengkap, atau ajukan kebutuhan khusus langsung ke admin.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <SpotlightGlassCard className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-cobalt/20 border border-sky-400/25 px-3 py-1 text-xs font-semibold text-sky-300">
                  Paket Siap Pakai
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-xs text-slate-400">Mulai dari</span>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">
                    Rp 30.000
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-2">
                  Cocok untuk landing page usaha, profil jasa, portofolio, maupun halaman promosi cepat jadi.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Gratis Domain siap akses</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Server className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Gratis Hosting cepat & stabil</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Gratis Sertifikat SSL (HTTPS aman)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <RefreshCw className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Garansi revisi sampai sesuai</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openChat("Paket Website Mulai Rp 30.000")}
                className="mt-8 w-full rounded-xl bg-white hover:bg-slate-100 text-obsidian font-bold text-sm py-3.5 transition active:scale-[0.99]"
              >
                Pesan Paket Mulai Rp 30.000
              </button>
            </SpotlightGlassCard>

            <SpotlightGlassCard className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/15 px-3 py-1 text-xs font-semibold text-slate-200">
                  Custom Project
                </div>
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-white">
                  Request Fitur & Desain Khusus
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Butuh fitur tambahan atau tampilan khusus sesuai kebutuhan? Hubungi admin untuk diskusi fitur dan estimasi harga.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <Sliders className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Struktur & fitur disesuaikan permintaan</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Estimasi transparan langsung via chat admin</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openChat("Custom Website & Estimasi Harga")}
                className="mt-8 w-full rounded-xl glass-floating hover:border-sky-400/40 text-white font-semibold text-sm py-3.5 transition active:scale-[0.99]"
              >
                Diskusi & Estimasi via Admin
              </button>
            </SpotlightGlassCard>
          </div>
        </section>

        <section id="visi-misi" className="grid md:grid-cols-12 gap-6 items-stretch">
          <SpotlightGlassCard className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">Visi WebFast</h2>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Menjadi layanan pembuatan website yang cepat, terjangkau, dan dapat diandalkan agar setiap ide, usaha, dan kreator dapat hadir secara profesional di internet tanpa hambatan biaya maupun proses yang rumit.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400">
              webfast.biz.id
            </div>
          </SpotlightGlassCard>

          <SpotlightGlassCard className="md:col-span-7 p-6 sm:p-7">
            <h2 className="text-xl font-bold text-white">Misi Kami</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Menghadirkan pembuatan website yang efisien, tepat sasaran, dan terjangkau mulai dari Rp 30.000 dengan paket siap pakai yang mencakup domain, hosting, dan SSL.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Menjaga kualitas hasil kerja dengan garansi revisi dan alur pengerjaan yang jelas serta transparan.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Membantu klien membangun kehadiran digital yang kuat dan mudah diakses oleh audiens mereka.
                </span>
              </li>
            </ul>
          </SpotlightGlassCard>
        </section>
      </main>

      <AdminChatModal
        open={chatState.open}
        topic={chatState.topic}
        onClose={() => setChatState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/adminpanel" element={<AdminPanel />} />
    </Routes>
  );
}
