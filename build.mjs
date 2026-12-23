// Writes index.html from tools.json. Run: node build.mjs
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync("tools.json", "utf8"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const slug = (s) => s.toLowerCase().replace(/\(.*\)/, "").trim().replace(/[^a-z]+/g, "-");
const item = (t) => `<li><a href="${esc(t.url)}">${esc(t.name)}</a><p>${esc(t.text)}</p></li>`;
const all = Object.values(d.tools);
const section = (c) => `<section id="${slug(c)}"><h2>${esc(c)}</h2><ul>${all.filter((t) => t.courses.includes(c)).map(item).join("\n")}</ul></section>`;
fs.writeFileSync("index.html", `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Class Tools</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
<h1>Class Tools</h1>
<nav aria-label="Courses">${d.courses.map((c) => `<a href="#${slug(c)}">${esc(c)}</a>`).join("\n")}</nav>
</header>
<main>
<section class="every" id="every-class"><h2>Every class</h2><ul>${d.everyday.map((k) => item(d.tools[k])).join("\n")}</ul></section>
${d.courses.map(section).join("\n")}
</main>
</body>
</html>
`);
