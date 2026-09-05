import puppeteer from "puppeteer-core";

const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:4317";

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox"] });
let fail = 0;
const check = (name, cond) => {
  console.log(`${cond ? "ok  " : "FAIL"} ${name}`);
  if (!cond) fail++;
};

/* ——— 1. Text clipping on every route @375 ——— */
const page = await browser.newPage();
await page.setViewport({ width: 375, height: 812 });
for (const route of ["/", "/work", "/work/adeyemi-okafor", "/services", "/about", "/contact"]) {
  await page.goto(BASE + route, { waitUntil: "networkidle0", timeout: 25000 });
  await new Promise((r) => setTimeout(r, 400));
  const clipped = await page.evaluate(() => {
    const found = [];
    document.querySelectorAll("body *").forEach((el) => {
      const cls = typeof el.className === "string" ? el.className : "";
      if (cls.includes("marquee")) return;
      if (el.scrollWidth > el.clientWidth + 2) {
        const o = getComputedStyle(el);
        if (o.overflowX === "hidden" || o.overflowX === "auto")
          found.push(`${el.tagName}.${cls.slice(0, 50)} sw=${el.scrollWidth} cw=${el.clientWidth}`);
      }
    });
    return found.slice(0, 6);
  });
  check(`no clipped text @375 ${route}`, clipped.length === 0);
  if (clipped.length) console.log("   " + clipped.join("\n   "));
}

/* ——— 2. Mobile menu ——— */
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await page.click('button[aria-label="Open menu"]');
await new Promise((r) => setTimeout(r, 800));
const menu = await page.evaluate(() => {
  const el = document.getElementById("mobile-menu");
  const links = [...el.querySelectorAll("a")].map((a) => {
    const r = a.getBoundingClientRect();
    return `${a.textContent.trim()} [${Math.round(r.left)},${Math.round(r.top)}–${Math.round(r.right)},${Math.round(r.bottom)}]`;
  });
  return {
    open: getComputedStyle(el).opacity === "1",
    noOverflow: document.documentElement.scrollWidth <= window.innerWidth,
    links,
  };
});
check("mobile menu opens", menu.open);
check("mobile menu no overflow", menu.noOverflow);
check(`mobile menu links on-screen (${menu.links.length})`, menu.links.length >= 5);
menu.links.slice(0, 6).forEach((l) => console.log("   link " + l));
await page.keyboard.press("Escape");
await new Promise((r) => setTimeout(r, 600));
const closed = await page.$eval("#mobile-menu", (el) => el.hasAttribute("inert") || getComputedStyle(el).opacity === "0");
check("mobile menu closes on Escape", closed);

/* ——— 3. Booking wizard walk-through @375 ——— */
await page.goto(BASE + "/contact", { waitUntil: "networkidle0" });
await page.click('button[type="submit"]');
check("step1 empty submit shows error", (await page.content()).includes("Please choose the kind of occasion."));
await page.select("#occasion", "Wedding or traditional ceremony");
await page.type("#date", "March 2027");
await page.type("#guests", "300");
await page.type("#location", "Ibadan");
await page.click('button[type="submit"]');
await new Promise((r) => setTimeout(r, 500));
check("advances to step 2", (await page.content()).includes("Your details & the brief."));
await page.click('button[type="submit"]');
const errs = await page.evaluate(() =>
  ["Select at least one discipline.", "Please tell us your name.", "Please enter a valid email address.", "A few more words help us reply properly."].every((t) =>
    document.body.innerText.includes(t)
  )
);
check("step2 validation errors all show", errs);
await page.evaluate(() => {
  const chip = [...document.querySelectorAll("button[aria-pressed]")].find((b) => b.textContent.includes("Event planning"));
  chip.click();
});
await page.select("#budget", "₦10 – ₦30 million");
await page.type("#name", "Adaeze Okafor");
await page.type("#email", "adaeze@example.com");
await page.type("#message", "A garden wedding for 300 guests next March, with full planning and styling.");
await page.click('button[type="submit"]');
await new Promise((r) => setTimeout(r, 500));
check("advances to step 3 (review)", (await page.content()).includes("Review before you send."));
const review = await page.evaluate(() => document.body.innerText.includes("300") && document.body.innerText.includes("Adaeze Okafor") && document.body.innerText.includes("Event planning"));
check("review shows entered data", review);
await page.click('button[type="submit"]');
await new Promise((r) => setTimeout(r, 500));
check("success state renders", (await page.content()).includes("Thank you, Adaeze"));

await browser.close();
process.exit(fail ? 1 : 0);