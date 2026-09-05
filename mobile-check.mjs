import puppeteer from "puppeteer-core";

const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:4317";
const routes = ["/", "/work", "/work/adeyemi-okafor", "/services", "/about", "/contact"];
const widths = [320, 375, 768, 1024];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox"] });

let fail = 0;
for (const w of widths) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: 812 });
  for (const route of routes) {
    await page.goto(BASE + route, { waitUntil: "networkidle0", timeout: 25000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 500));
    const report = await page.evaluate(() => {
      const iw = window.innerWidth;
      const sw = document.documentElement.scrollWidth;
      const offenders = [];
      const clips = (el) => {
        let p = el.parentElement;
        while (p) {
          const o = getComputedStyle(p);
          if (
            o.overflowX === "hidden" || o.overflowX === "auto" || o.overflowX === "scroll" ||
            o.overflowY === "hidden" || o.overflowY === "auto" || o.overflowY === "scroll"
          )
            return true;
          p = p.parentElement;
        }
        return false;
      };
      const walk = (el) => {
        if (el.nodeType !== 1) return;
        const r = el.getBoundingClientRect();
        if (!clips(el) && (r.right > iw + 1 || r.left < -1)) {
          const cls = typeof el.className === "string" ? el.className.slice(0, 70) : "";
          offenders.push(
            `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}.${cls} left=${Math.round(r.left)} right=${Math.round(r.right)}`
          );
        }
        for (const c of el.children) walk(c);
      };
      walk(document.body);
      return { sw, iw, offenders: offenders.slice(0, 10) };
    });
    if (report.sw > report.iw) {
      fail++;
      console.log(`OVERFLOW w=${w} ${route}  scrollWidth=${report.sw} inner=${report.iw}`);
      report.offenders.forEach((x) => console.log("   " + x));
    } else {
      console.log(`ok       w=${w} ${route}`);
    }
  }
  await page.close();
}
await browser.close();
process.exit(fail ? 1 : 0);