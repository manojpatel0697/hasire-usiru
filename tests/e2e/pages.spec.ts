import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const paths = [
  "/",
  "/about",
  "/pilot",
  "/green-school",
  "/vision-2047",
  "/impact",
  "/green-gang",
  "/join",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
];

for (const path of paths) {
  test(`${path} is healthy`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);

    for (const width of [320, page.viewportSize()!.width]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(0);
    }

    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test("titles are unique and every internal link and anchor works", async ({ page, request }) => {
  test.skip(test.info().project.name !== "chromium", "same markup in every browser");
  const titles = new Set<string>();
  const links = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    titles.add(await page.title());
    for (const href of await page
      .locator("a[href^='/'], a[href^='#']")
      .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href)))
      links.add(href);
  }
  expect(titles.size).toBe(paths.length);
  for (const link of links) {
    const res = await request.get(link);
    expect(res.status(), link).toBe(200);
    const hash = new URL(link).hash.slice(1);
    if (hash) expect(await res.text(), link).toContain(`id="${hash}"`);
  }
});

test("every picture loads and is resized for the screen", async ({ page, request }) => {
  test.skip(test.info().project.name !== "chromium", "server behaviour");
  const small = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    for (const src of await page
      .locator("img[srcset]")
      .evaluateAll((is) => is.map((i) => (i as HTMLImageElement).srcset.split(" ")[0])))
      small.add(src);
  }
  expect(small.size).toBeGreaterThan(10);
  for (const src of small) {
    const res = await request.get(src, { headers: { accept: "image/webp" } });
    expect(res.status(), src).toBe(200);
    // The smallest size of a photo is a few KB; the originals are 100 to 400 KB.
    expect((await res.body()).byteLength, src).toBeLessThan(
      Number(new URL(src, "http://x").searchParams.get("w")) * 250,
    );
  }
});

test("unknown pages show the custom 404", async ({ page }) => {
  expect((await page.goto("/nope"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nothing is growing here");
});

test("the old Start at home address still leads somewhere useful", async ({ page }) => {
  await page.goto("/start-at-home");
  await expect(page).toHaveURL(/\/green-gang$/);
  await expect(page.getByRole("heading", { name: "Small actions you can start today" })).toBeVisible();
});

test("menu, keyboard and logo work", async ({ page, isMobile }) => {
  await page.goto("/about");
  if (isMobile) {
    const button = page.getByRole("button", { name: "Menu" });
    // A tap before the script has loaded is lost, so try until the menu is open.
    await expect(async () => {
      await button.click({ timeout: 1000 });
      await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible({ timeout: 1000 });
    }).toPass();
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
    await button.click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Impact" }).click();
    await expect(page).toHaveURL("/impact");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
    await button.click();
    await page.goBack();
    await expect(page).toHaveURL("/about");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
    await page.goForward();
    await expect(page).toHaveURL("/impact");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Pilot" }).click();
    await expect(page).toHaveURL("/pilot");
  }
  await page.getByRole("banner").getByRole("link", { name: "Hasire Usiru, home" }).click();
  await expect(page).toHaveURL("/");
});

test("security headers and private files", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic';/);
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["strict-transport-security"]).toBeTruthy();
  expect(h["x-powered-by"]).toBeUndefined();
  for (const path of ["/.env", "/.git/config", "/package.json"])
    expect((await request.get(path)).status(), path).toBe(404);
  for (const path of ["/sitemap.xml", "/robots.txt", "/og.jpg", "/favicon.ico", "/icon.png"])
    expect((await request.get(path)).status(), path).toBe(200);
});

test("film posters wait until the visitor scrolls to them", async ({ page }) => {
  const posters: string[] = [];
  page.on("request", (r) => {
    if (/\/films\/.*\.webp/.test(r.url())) posters.push(r.url());
  });
  await page.goto("/green-school", { waitUntil: "load" });
  expect(posters).toEqual([]);
  await page.locator("video").first().scrollIntoViewIfNeeded();
  await expect.poll(() => posters.length).toBeGreaterThan(0);
});
