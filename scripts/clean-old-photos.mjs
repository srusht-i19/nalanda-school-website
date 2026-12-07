import fs from "fs";
import path from "path";

const run = process.argv.includes("--run");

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

// new photos to always keep
const keep = new Set(
  fs.existsSync("photos-original/new-all")
    ? fs.readdirSync("photos-original/new-all").map((f) => path.parse(f).name)
    : [],
);
// site assets to never touch
const protectedRe = /logo|favicon|icon|og-|og\.|mascot|hero|owl|apple-touch/i;

const code = ["content", "components", "app"]
  .flatMap((d) => (fs.existsSync(d) ? walk(d) : []))
  .filter((f) => /\.(ts|tsx|css)$/.test(f))
  .map((f) => fs.readFileSync(f, "utf8"))
  .join("\n");

const images = walk("public/images").filter((f) =>
  /\.(webp|jpe?g|png)$/i.test(f),
);
const old = images.filter((f) => {
  const name = path.basename(f);
  return (
    !code.includes(name) &&
    !keep.has(path.parse(name).name) &&
    !protectedRe.test(name)
  );
});

if (!old.length) {
  console.log("No unused old photos found.");
  process.exit();
}
fs.mkdirSync("photos-removed", { recursive: true });
for (const f of old) {
  if (run) {
    fs.renameSync(f, path.join("photos-removed", path.basename(f)));
    console.log("Moved  ", f);
  } else console.log("Would move", f);
}
console.log(
  run
    ? `\nDone. ${old.length} photos moved to photos-removed.`
    : `\n${old.length} photos would move. Run again with --run to do it.`,
);
