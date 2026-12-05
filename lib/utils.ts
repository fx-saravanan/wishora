export const NEW_YEAR = (() => {
  const d = new Date();
  return d.getMonth() >= 6 ? d.getFullYear() + 1 : d.getFullYear();
})();

export const whatsappUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

const TOKEN_KEY = "wishoraa:tokens";
export function saveDeleteToken(slug: string, token: string) {
  try {
    const all = JSON.parse(localStorage.getItem(TOKEN_KEY) || "{}");
    all[slug] = token;
    localStorage.setItem(TOKEN_KEY, JSON.stringify(all));
  } catch { /* storage unavailable */ }
}
export function getDeleteToken(slug: string): string | null {
  try { return JSON.parse(localStorage.getItem(TOKEN_KEY) || "{}")[slug] ?? null; } catch { return null; }
}
export function clearDeleteToken(slug: string) {
  try {
    const all = JSON.parse(localStorage.getItem(TOKEN_KEY) || "{}");
    delete all[slug];
    localStorage.setItem(TOKEN_KEY, JSON.stringify(all));
  } catch { /* ignore */ }
}
