import { CONTACT } from "../config";
import type { IconName } from "./icons";

/** Site içi linkleri base yoluna göre düzeltir (GitHub Pages alt klasörü için). */
export function url(path = "/") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base + (path.startsWith("/") ? path : "/" + path);
}

/** WhatsApp sohbetini hazır mesajla açan link. */
export function waLink(text = CONTACT.whatsappMessage, number = CONTACT.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** Sayfanın WhatsApp numarası: inşaat ve tadilat sayfalarında Mehmet Koçal, diğerlerinde Efe Koçal. */
export function waNumber(pathname: string) {
  const yapi = ["/yapi/", "/referanslar/", "/magaza-ofis-tadilati/"].some((p) => pathname.startsWith(url(p)));
  return yapi ? CONTACT.whatsappYapi : CONTACT.whatsapp;
}

/** tel: linki uluslararası biçimde (+90...). */
export function telLink() {
  const digits = CONTACT.phone.replace(/\D/g, "").replace(/^0/, "");
  return `tel:+90${digits}`;
}

export function contactLinks() {
  const c = CONTACT;
  const out: { label: string; value: string; href: string; icon: IconName; eml?: [string, string] }[] = [];
  if (c.whatsapp) out.push({ label: c.whatsappLabel ? `WhatsApp · ${c.whatsappLabel}` : "WhatsApp", value: c.whatsappDisplay || "Mesaj gönder", href: waLink(), icon: "whatsapp" });
  if (c.whatsappYapi) out.push({ label: `WhatsApp · ${c.whatsappYapiLabel}`, value: c.phone, href: waLink(undefined, c.whatsappYapi), icon: "whatsapp" });
  if (c.phone) out.push({ label: c.phoneLabel ? `Telefon · ${c.phoneLabel}` : "Telefon", value: c.phone, href: telLink(), icon: "phone" });
  if (c.email) {
    // Adres sayfa kodunda düz yazılmaz; tarayıcıda Base.astro'daki script birleştirir (spam botlarına karşı).
    const [u, d] = c.email.split("@");
    out.push({ label: "E-posta", value: `${u} [at] ${d}`, href: "#", icon: "email", eml: [u, d] });
  }
  if (c.instagram) out.push({ label: "Instagram", value: "@" + c.instagram, href: "https://instagram.com/" + c.instagram, icon: "instagram" });
  if (c.linkedin) out.push({ label: "LinkedIn", value: "Profil", href: c.linkedin, icon: "linkedin" });
  if (c.github) out.push({ label: "GitHub", value: "Profil", href: c.github, icon: "github" });
  return out;
}

export function formatDate(d: Date) {
  return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}
