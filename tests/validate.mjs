import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");
const css = readFileSync(join(root, "styles.css"), "utf8");
const js = readFileSync(join(root, "app.js"), "utf8");
const readme = readFileSync(join(root, "README.md"), "utf8");
let fail = 0;
const check = (name, ok) => { console.log((ok ? "PASS" : "FAIL") + " " + name); if (!ok) fail++; };

// payload budget
const payload = ["index.html", "styles.css", "app.js"]
  .reduce((n, f) => n + statSync(join(root, f)).size, 0);
check(`initial HTML+CSS+JS ${payload}B <= 150KB`, payload <= 150 * 1024);

// formal checklist
check("absolute OG image", html.includes('property="og:image" content="https://vincentmaxz.github.io/billing-habis/og.png"'));
check("OG dimensions", html.includes('og:image:width" content="1200"') && html.includes('og:image:height" content="630"'));
check("twitter large card", html.includes('twitter:card" content="summary_large_image"'));
check("bounty link in page", (html.match(/poidh\.xyz\/base\/bounty\/1585/g) || []).length >= 2);
check("zoom allowed", !/user-scalable=no|maximum-scale/.test(html));
check("LICENSE exists MIT", existsSync(join(root, "LICENSE")) &&
  readFileSync(join(root, "LICENSE"), "utf8").startsWith("MIT License"));
check("README sources + original-assets", readme.includes("Historical sources") && readme.includes("Original-assets"));
check("og.png exists", existsSync(join(root, "og.png")));
check("claim screenshot exists", existsSync(join(root, "claim-screenshot.png")));

// eras & facts extracted from app.js data
const years = [...js.matchAll(/\{year:(\d{4}),device:/g)].map(m => +m[1]);
check("6 eras 1999..2016", JSON.stringify(years) === JSON.stringify([1999, 2003, 2005, 2008, 2012, 2016]));
const factCount = (js.match(/\bF\("(release|peak|wayback)"/g) || []).length;
check(`facts with sources: ${factCount} >= 24`, factCount >= 24);
const srcs = [...js.matchAll(/"(https?:\/\/[^"]+)"/g)].map(m => m[1])
  .filter(u => !u.includes("poidh.xyz"));
check(`source URLs: ${srcs.length} all http(s)`, srcs.length >= 24);
check("correct kaskus.us wayback", js.includes("web.archive.org/web/20090109044459/http://www.kaskus.us/"));
check("geocities wayback", js.includes("web.archive.org/web/19991128084647/http://geocities.yahoo.com/home/"));
check("friendster wayback", js.includes("web.archive.org/web/20040114034210/http://www.friendster.com/index.jsp"));
check("no wrong CERN 404 link", !js.includes("home.cern/science/computing/birth-web"));
check("CERN licensing link", html.includes("the-birth-of-the-web/licensing-web"));
check("no FJB founding claim", !/FJB[^.]{0,60}(founded|launched|since) (in )?20\d\d/i.test(js));
check("Nyan labelled 2011", /Nyan Cat is a 2011/.test(js));
check("Facebook adoption not launch", /2008 is mass adoption, not a launch/.test(js));
check("Pokemon GO early August ID", /early August 2016/.test(js));

// a11y / mechanics hooks
for (const [name, re] of [
  ["no-timer mode button", /Mode santai \/ No timer/],
  ["pause/extend/disable", /id="pause-btn"/],
  ["reduced motion css", /prefers-reduced-motion/],
  ["focus visible", /:focus-visible/],
  ["aria-live announcer", /aria-live="polite"/],
  ["guestbook localStorage", /localStorage/],
  ["member card canvas 1080x1350", /c\.width=1080;c\.height=1350/],
  ["toggle world/warnet", /Around the world/],
  ["era pills", /era-pills/],
]) check(name, re.test(html + css + js));

// local links resolve
for (const ref of [...html.matchAll(/(?:href|src)="(?!https?:|data:|#)([^"]+)"/g)].map(m => m[1]))
  check("local ref " + ref, existsSync(join(root, ref)));

console.log(fail ? `\n${fail} FAILURES` : "\nALL PASS");
process.exit(fail ? 1 : 0);
