import fs from "fs";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "Images");
const dest = path.join(root, "public", "media");

function slug(name) {
  const ext = path.extname(name);
  const base = path.basename(name, ext);
  const s = base
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
  return `${s}${ext.toLowerCase()}`;
}

function walk(dir, rel = "") {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    const next = rel ? path.join(rel, ent.name) : ent.name;
    if (ent.isDirectory()) out.push(...walk(abs, next));
    else if (/\.(jpe?g|png|webp)$/i.test(ent.name)) {
      out.push({
        abs,
        rel: next,
        title: path.basename(ent.name, path.extname(ent.name)),
      });
    }
  }
  return out;
}

fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(path.join(root, "data"), { recursive: true });

const manifest = walk(src).map((file) => {
  const parts = file.rel.split(path.sep);
  const folderParts = parts.slice(0, -1);
  const folderSlug = folderParts.map((part) => slug(part).replace(/\.[a-z0-9]+$/, "")).join("/");
  const filename = slug(parts.at(-1));
  const url = `/media/${[folderSlug, filename].filter(Boolean).join("/")}`;
  const destFile = path.join(dest, folderSlug, filename);
  fs.mkdirSync(path.dirname(destFile), { recursive: true });
  fs.copyFileSync(file.abs, destFile);
  return {
    title: file.title,
    folder: folderParts.join("/"),
    src: url,
  };
});

fs.writeFileSync(path.join(root, "data", "media.json"), JSON.stringify(manifest, null, 2));
console.log(`copied ${manifest.length} files`);
