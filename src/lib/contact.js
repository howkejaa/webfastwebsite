export const ADMIN_CONTACTS = {
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || "6288906113609").replace(/\D/g, ""),
  telegramUsername: (import.meta.env.VITE_TELEGRAM_USERNAME || "howkejaa").replace(/^@/, ""),
};

export function buildWhatsAppUrl(topic = "Paket Website Mulai Rp 30.000") {
  const message = `Halo Admin WebFast, saya mau tanya/pesan (${topic}). Boleh info detail dan estimasinya?`;
  return `https://wa.me/${ADMIN_CONTACTS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildTelegramUrl(topic = "Paket Website Mulai Rp 30.000") {
  const message = `Halo Admin WebFast, saya mau tanya/pesan (${topic}). Boleh info detail dan estimasinya?`;
  return `https://t.me/${ADMIN_CONTACTS.telegramUsername}?text=${encodeURIComponent(message)}`;
}
