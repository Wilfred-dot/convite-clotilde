import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tpl = fs.readFileSync(path.join(root, "invite/template.html"), "utf8");

// A música é o primeiro ficheiro .mp3 (ou .m4a) da pasta public, seja qual for o nome
const musicFile = fs.readdirSync(path.join(root, "public")).filter((f) => /\.(mp3|m4a)$/i.test(f)).sort()[0] || "musica.m4a";
const musicType = /\.m4a$/i.test(musicFile) ? "audio/mp4" : "audio/mpeg";

const site = tpl
  .replace("__FOTO1__", "/fotos/foto-1.jpg").replace("__FOTO2__", "/fotos/foto-2.jpg")
  .replace("__MUSIC__", "/" + encodeURIComponent(musicFile));
fs.writeFileSync(
  path.join(root, "lib/inviteHtml.ts"),
  "// Gerado por scripts/build-invite.mjs a partir de invite/template.html. Não editar.\nexport const INVITE_HTML = " + JSON.stringify(site) + ";\n"
);

// Pré-visualização autónoma (um só ficheiro): node scripts/build-invite.mjs saida.html
const out = process.argv[2];
if (out) {
  const b64 = (f, t) => `data:${t};base64,` + fs.readFileSync(path.join(root, f)).toString("base64");
  const html = tpl
    .replace("__FOTO1__", b64("public/fotos/foto-1.jpg", "image/jpeg")).replace("__FOTO2__", b64("public/fotos/foto-2.jpg", "image/jpeg"))
    .replace("__MUSIC__", b64("public/" + musicFile, musicType))
    .replace('"__GUEST__"', '""').replace("__PEOPLE__", "0");
  fs.writeFileSync(out, html);
}
