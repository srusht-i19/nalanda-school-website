import fs from "fs";
import path from "path";

const walk = (d, out = []) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) {
      if (!["node_modules", ".next", "out", ".git"].includes(f.name))
        walk(p, out);
    } else out.push(p);
  }
  return out;
};

const images = walk("public/images").filter((f) =>
  /\.(webp|jpe?g|png)$/i.test(f),
);
const code = ["content", "components", "app"]
  .filter(fs.existsSync)
  .flatMap((d) => walk(d))
  .filter((f) => /\.(ts|tsx)$/.test(f))
  .map((f) => ({ f, t: fs.readFileSync(f, "utf8") }));

let html = `<body style="font-family:sans-serif"><h2>${images.length} photos</h2><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">`;
for (const img of images) {
  const name = path.basename(img);
  const used = code.filter((c) => c.t.includes(name)).map((c) => c.f);
  html += `<div style="border:1px solid #ccc;padding:6px;font-size:12px">
  <img src="${img.replace(/\\/g, "/")}" style="width:100%;height:160px;object-fit:contain;background:#eee">
  <b>${name}</b><br>${used.length ? "Used in: " + used.join(", ") : "<span style='color:red'>NOT USED</span>"}</div>`;
}
fs.writeFileSync("photo-audit.html", html + "</div></body>");
console.log("Open photo-audit.html in your browser");
