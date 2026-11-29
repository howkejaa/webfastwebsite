import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Lock, Plus, Trash2, ArrowLeft, Upload, Eye, EyeOff } from "lucide-react";
import { supabase } from "../lib/supabase";

const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || "202699";

export default function AdminPanel() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem("webfast_admin") === "1"
  );
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [durationMs, setDurationMs] = useState(4500);
  const [sortOrder, setSortOrder] = useState(1);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput.trim() === String(ADMIN_PIN)) {
      sessionStorage.setItem("webfast_admin", "1");
      setUnlocked(true);
      setPinError("");
    } else {
      setPinError("PIN admin salah.");
    }
  };

  const fetchAllSlides = async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("slider_blocks")
      .select("*")
      .order("sort_order", { ascending: true });
    if (!error && data) {
      setSlides(data);
      setSortOrder(data.length + 1);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (unlocked) fetchAllSlides();
  }, [unlocked]);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !supabase) return;
    setSaving(true);
    setStatusMsg("Mengunggah gambar...");

    const ext = file.name.split(".").pop();
    const filePath = `slide-${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("webfast-slider")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      setStatusMsg(`Gagal upload: ${uploadError.message}`);
      setSaving(false);
      return;
    }

    const { data } = supabase.storage
      .from("webfast-slider")
      .getPublicUrl(filePath);

    setImageUrl(data.publicUrl);
    setStatusMsg("Gambar berhasil diunggah.");
    setSaving(false);
  };

  const handleAddSlide = async (e) => {
    e.preventDefault();
    if (!supabase || !imageUrl.trim()) {
      setStatusMsg("Isi URL gambar atau unggah file terlebih dahulu.");
      return;
    }
    setSaving(true);
    const { error } = await supabase.from("slider_blocks").insert({
      title: title.trim() || "WebFast Showcase",
      caption: caption.trim(),
      image_url: imageUrl.trim(),
      duration_ms: Number(durationMs) || 4500,
      sort_order: Number(sortOrder) || 1,
      is_active: true,
    });

    if (error) {
      setStatusMsg(`Gagal simpan: ${error.message}`);
    } else {
      setTitle("");
      setCaption("");
      setImageUrl("");
      setStatusMsg("Slide baru berhasil ditambahkan.");
      fetchAllSlides();
    }
    setSaving(false);
  };

  const toggleActive = async (slide) => {
    if (!supabase) return;
    await supabase
      .from("slider_blocks")
      .update({ is_active: !slide.is_active })
      .eq("id", slide.id);
    fetchAllSlides();
  };

  const handleDelete = async (id) => {
    if (!supabase) return;
    await supabase.from("slider_blocks").delete().eq("id", id);
    fetchAllSlides();
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-sm rounded-2xl glass-floating p-6 space-y-4"
        >
          <div className="w-11 h-11 rounded-xl bg-cobalt/20 border border-sky-400/25 flex items-center justify-center text-sky-300">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Admin Panel WebFast</h1>
            <p className="text-xs text-slate-400 mt-1">
              Masukkan PIN untuk mengatur Block Image Slider.
            </p>
          </div>
          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="PIN Admin"
            className="w-full rounded-xl bg-obsidian/80 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
          />
          {pinError && <p className="text-xs text-rose-400">{pinError}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-cobalt hover:bg-blue-500 text-white font-semibold text-sm py-2.5 transition"
          >
            Buka Panel
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian text-slate-100 px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">Kelola Block Image Slider</h1>
            <p className="text-xs text-slate-400">webfast.biz.id/adminpanel</p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full glass-floating px-4 py-2 text-xs font-medium text-sky-300 hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali</span>
          </Link>
        </div>

        <form onSubmit={handleAddSlide} className="rounded-2xl glass-surface p-5 space-y-4">
          <h2 className="text-sm font-semibold text-white">Tambah Slide Balok Baru</h2>

          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul Slide (opsional)"
              className="rounded-xl bg-obsidian/80 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            />
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Deskripsi singkat (opsional)"
              className="rounded-xl bg-obsidian/80 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="space-y-2">
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="URL Gambar atau upload lewat tombol di bawah"
              className="w-full rounded-xl bg-obsidian/80 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            />
            <label className="inline-flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 px-3.5 py-2 text-xs font-medium text-sky-300 cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>Upload Gambar ke Supabase</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Durasi Slide (ms)</label>
              <input
                type="number"
                min="1500"
                max="30000"
                step="500"
                value={durationMs}
                onChange={(e) => setDurationMs(e.target.value)}
                className="w-full rounded-xl bg-obsidian/80 border border-white/15 px-3.5 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Urutan Tampil</label>
              <input
                type="number"
                min="1"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full rounded-xl bg-obsidian/80 border border-white/15 px-3.5 py-2 text-sm text-white"
              />
            </div>
          </div>

          {statusMsg && <p className="text-xs text-sky-300">{statusMsg}</p>}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-cobalt hover:bg-blue-500 disabled:opacity-50 text-white font-semibold text-sm py-3 transition"
          >
            <Plus className="w-4 h-4" />
            <span>{saving ? "Menyimpan..." : "Simpan Slide"}</span>
          </button>
        </form>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-300">Daftar Slide Aktif</h2>
          {loading ? (
            <p className="text-xs text-slate-400">Memuat daftar slide...</p>
          ) : slides.length === 0 ? (
            <p className="text-xs text-slate-400">Belum ada slide di Supabase.</p>
          ) : (
            slides.map((slide) => (
              <div
                key={slide.id}
                className="rounded-2xl glass-surface p-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={slide.image_url}
                    alt={slide.title}
                    className="w-20 h-12 rounded-lg object-cover shrink-0 bg-slate-900"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">
                      #{slide.sort_order} — {slide.title}
                    </div>
                    <div className="text-xs text-slate-400">
                      Durasi {slide.duration_ms} ms • {slide.is_active ? "Aktif" : "Nonaktif"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleActive(slide)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-sky-300"
                    title="Aktif/Nonaktifkan"
                  >
                    {slide.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(slide.id)}
                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
