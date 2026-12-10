import { INVITE_HTML } from "./inviteHtml";
import { SITE_URL } from "./config";

const clean = (s: string) => s.replace(/[^\p{L}\p{N}\s'’-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 80);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function renderInvite(guest: string, origin: string = SITE_URL, people: number = 0): string {
  const name = clean(guest);
  const title = name ? `Convite para ${name} · Clotilde 75 Anos` : "Clotilde · 75 Anos";
  const ogTitle = name ? `${name}, estás convidado(a) para os 75 anos da Clotilde` : "Clotilde celebra 75 anos";
  const desc = "Domingo, 27 de Dezembro de 2026, às 12h30 · Beira";
  const img = `${origin}/og.jpg`;
  const body = INVITE_HTML
    .replace(/<title>.*?<\/title>/, "")
    .replace('"__GUEST__"', JSON.stringify(name).replace(/</g, "\\u003c"))
    .replace("__PEOPLE__", String(Math.min(Math.max(Math.floor(people) || 0, 0), 50)));
  return `<!doctype html><html lang="pt"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="theme-color" content="#062018">
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex,nofollow">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_PT">
<meta property="og:title" content="${esc(ogTitle)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${img}">
<link rel="icon" href="/icon.svg"><style>html,body{margin:0;background:#03130e}</style></head>
<body>${body}</body></html>`;
}

export const htmlResponse = (html: string) =>
  new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, s-maxage=600" } });
