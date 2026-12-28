import { randomUUID } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";

// Every test gets its own address so the per-IP rate limit does not link them.
test.beforeEach(async ({ context }) => {
  await context.route("**/api/**", (route) =>
    route.continue({ headers: { ...route.request().headers(), "x-forwarded-for": randomUUID() } }),
  );
});

async function fill(page: Page, age: string) {
  await page.getByLabel("Full name").fill("Asha Rao");
  await page.getByLabel(/^Age/).fill(age);
  await page.getByLabel("City").fill("Bengaluru");
  await page.getByLabel("Adult contact email").fill("meera@example.com");
  await page.getByLabel("Why do you want to join").fill("I like growing food.");
  await page.getByLabel("What impact").fill("Less waste at lunch.");
  await page.getByLabel("Your future plans").fill("Start a compost bay.");
  await page.getByRole("checkbox").check();
}

test("registration asks for a guardian under 18, then sends", async ({ page }) => {
  await page.goto("/join");
  await page.waitForTimeout(2100); // the server treats faster submissions as bots
  await fill(page, "14");
  await page.getByRole("button", { name: "Send registration" }).click();
  const guardian = page.getByLabel("Parent / guardian name *");
  await expect(guardian).toBeFocused();
  await expect(guardian).toHaveAttribute("aria-invalid", "true");
  await guardian.fill("Meera Rao");
  const sent = page.waitForResponse("**/api/register");
  await page.getByRole("button", { name: "Send registration" }).click();
  expect((await sent).status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Your registration has been sent." })).toBeFocused();
});

test("a server failure keeps the answers and explains what to do", async ({ page }) => {
  await page.route("**/api/register", (r) =>
    r.fulfill({ status: 502, json: { message: "We could not send this just now. Your answers are still here." } }),
  );
  await page.goto("/join");
  await fill(page, "30");
  await page.getByRole("button", { name: "Send registration" }).click();
  await expect(page.locator("form [role=alert]")).toContainText("Your answers are still here");
  await expect(page.getByLabel("Full name")).toHaveValue("Asha Rao");
});

test("enquiry form sends", async ({ page }) => {
  await page.goto("/contact");
  await page.waitForTimeout(2100);
  await page.getByLabel("Your name").fill("Ravi");
  await page.getByLabel("Email", { exact: false }).first().fill("ravi@example.com");
  await page.getByLabel("What is it about?").selectOption({ index: 1 });
  await page.getByLabel("Message").fill("We have a sunny wall and a kitchen.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("heading", { name: "Your enquiry has been sent." })).toBeVisible();
});

test("the API refuses bad requests", async ({ request, baseURL }) => {
  test.skip(test.info().project.name !== "chromium", "server only");
  const data = {
    name: "A B",
    email: "a@example.com",
    topic: "Something else",
    message: "Hello there team",
    consent: true,
  };
  const ip = randomUUID();
  const post = (over: object = {}, headers: Record<string, string> = {}) =>
    request.post("/api/enquiry", {
      data: { id: randomUUID(), elapsed: 9000, data, ...over },
      headers: { origin: baseURL!, "x-forwarded-for": ip, ...headers },
    });

  expect((await post({}, { origin: "https://evil.example" })).status()).toBe(403);
  expect((await post({ data: { ...data, email: "x" } })).status()).toBe(422);
  expect((await post({ data: { ...data, message: "x".repeat(30_000) } })).status()).toBe(413);
  expect((await request.get("/api/enquiry")).status()).toBe(405);
  expect((await request.post("/api/other", { data: {} })).status()).toBe(404);
  for (let i = 0; i < 5; i++) expect((await post()).status()).toBe(200);
  expect((await post()).status()).toBe(429);
});
