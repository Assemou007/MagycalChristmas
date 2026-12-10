export function cleanName(value) {
  return value.trim().replace(/\s+/g, " ").slice(0, 45);
}

export function makeCardLink(name) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("pour", name);
  return url.toString();
}

export function readNameFromUrl() {
  const raw = new URLSearchParams(window.location.search).get("pour");
  if (!raw) return "";
  return cleanName(raw) || "toi";
}

export function makeWhatsAppLink(name) {
  const link = makeCardLink(name);
  const message = `Un vœu de Noël pour ${name} 🎄 Ouvre ta carte : ${link}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
