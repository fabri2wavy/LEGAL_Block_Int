import { test, expect, type Page } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { navigation, legalPaths } from "../../src/config/site";
import { messages as t } from "../../src/messages";
import { institution } from "../../src/config/institution";

async function checkAccessibility(page: Page) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    result.violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target) })),
  ).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
});

test("página, metadatos y enlaces de navegación", async ({ page, request, isMobile }) => {
  await expect(page.locator("h1")).toHaveText(t.hero.title.join(" "));
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
  expect(schema.name).toEqual(institution.name);
  const missing = await page.evaluate(() =>
    [...document.links]
      .filter((a) => a.hash && !document.getElementById(a.hash.slice(1)))
      .map((a) => a.href),
  );
  expect(missing).toEqual([]);
  for (const path of ["/robots.txt", "/sitemap.xml", "/icon.png", institution.socialImage]) {
    expect((await request.get(path)).ok()).toBeTruthy();
  }
  for (const id of navigation) {
    if (isMobile) await page.locator(".menu-trigger").click();
    const menu = page.locator(isMobile ? ".mobile-menu" : "header .desktop-nav");
    await menu.getByRole("link", { name: t.nav[id], exact: true }).click();
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
    if (isMobile) await expect(menu).toBeHidden();
    await expect(page.locator("#" + id)).toBeInViewport();
    await expect(page.locator(`.desktop-nav a[href="/#${id}"]`)).toHaveAttribute(
      "aria-current",
      "location",
    );
  }
  await page.locator(".site-footer .circle").click();
  await expect(page.locator(".hero h1")).toBeInViewport();
  await page.locator(".mission-link").click();
  await expect(page.locator("#mision")).toBeInViewport();
  await page.locator(".hero-actions .button").click();
  await expect(page.locator("#membresia")).toBeInViewport();
  await page.locator("header .brand").click();
  await expect(page.locator("#inicio")).toBeInViewport();
  if (isMobile) {
    await page.locator(".menu-trigger").click();
    await page.locator(".mobile-menu .button").click();
  } else await page.locator(".header-inner .button").first().click();
  await expect(page.locator("#membresia")).toBeInViewport();
  if (isMobile) await expect(page.locator(".mobile-menu")).toBeHidden();
  for (const path of legalPaths) {
    await page.locator(`footer a[href="/${path}"]`).click();
    await expect(page.locator("h1")).toHaveText(t.legal[path]);
    await expect(page.locator(".legal-page")).toContainText(t.legal.pending);
    await page.getByRole("main").getByRole("link", { name: t.legal.back }).click();
    await expect(page.locator("#inicio")).toBeInViewport();
  }
});

test("galería, teclado, foco, imágenes y accesibilidad", async ({
  page,
  isMobile,
  browserName,
}) => {
  await page.keyboard.press("Tab");
  if (browserName === "webkit") {
    // Mobile WebKit tabs to controls by default. Check both that path and skip activation.
    await expect(page.locator(".menu-trigger")).toBeFocused();
    await page.locator(".skip-link").focus();
  }
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  for (const [button, expected] of [
    [t.a11y.next, t.a11y.city],
    [t.a11y.next, t.a11y.library],
    [t.a11y.prev, t.a11y.city],
    [t.a11y.prev, t.a11y.portico],
  ]) {
    await page.getByRole("button", { name: button }).click();
    await expect(page.locator(".hero-photos img.shown")).toHaveAttribute("alt", expected);
  }
  await checkAccessibility(page);
  if (isMobile) {
    await page.locator(".menu-trigger").click();
    await checkAccessibility(page);
    await page.keyboard.press("Escape");
    await expect(page.locator(".menu-trigger")).toBeFocused();
  }
  await page.getByRole("button", { name: t.membership.action }).click();
  await expect(page.locator(".application")).toBeVisible();
  await checkAccessibility(page);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: t.membership.action })).toBeFocused();
});

test("formularios sin credenciales, validación sin transmitir datos", async ({ page, request }) => {
  const submissions: string[] = [];
  page.on("request", (req) => {
    if (req.method() === "POST") submissions.push(req.url());
  });
  for (const kind of ["contact", "membership"] as const) {
    if (kind === "membership")
      await page.getByRole("button", { name: t.membership.action }).click();
    const form = page.locator(`form[action="/api/${kind}"]`);
    const submit = form.locator('[type="submit"]');
    await submit.click();
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(kind === "contact" ? 6 : 9);
    await expect(form.locator('[name="name"]')).toBeFocused();
    const required = form.locator("input[required]:not([type=checkbox]), textarea");
    for (const field of await required.all()) {
      await field.fill(
        (await field.getAttribute("name")) === "email" ? "prueba@example.org" : "Prueba",
      );
    }
    if (kind === "contact") {
      await form.locator("select").selectOption("academic");
    } else {
      const linkedin = form.locator('[name="linkedin"]');
      await linkedin.fill("https://linkedin.com.invalid/");
      await submit.click();
      await expect(linkedin).toHaveAttribute("aria-invalid", "true");
      await linkedin.fill("");
    }
    await form.locator('[name="consent"]').check();
    await expect(form.locator(".delivery-note")).toBeVisible();
    await submit.click();
    await expect(form.getByRole("status")).toContainText(t.forms.unavailable);
    await expect(form.locator('[name="name"]')).toHaveValue("Prueba");
    await expect(submit).toBeEnabled();
    expect(submissions).toEqual([]);
    // Exercise the endpoint independently with synthetic data.
    const common = {
      name: "Prueba",
      email: "prueba@example.org",
      jurisdiction: "Prueba",
      consent: true,
    };
    const data =
      kind === "contact"
        ? { ...common, reason: "academic", message: "Prueba" }
        : {
            ...common,
            country: "Prueba",
            profession: "Prueba",
            organization: "Prueba",
            specialty: "Prueba",
            motivation: "Prueba",
          };
    const response = await request.post("/api/" + kind, { data });
    expect(response.status()).toBe(503);
  }
  await page.locator(".application-head button").click();
  await expect(page.locator(".application")).toBeHidden();
});

test("ancho de pantalla, imágenes y retículas", async ({ page, isMobile }) => {
  for (const width of isMobile
    ? [320, 360, 390, 430, 768, 834, 850, 851]
    : [768, 850, 900, 1024, 1180, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 840 });
    const audit = await page.evaluate(() => {
      const root = document.documentElement;
      const columns = [...document.querySelectorAll(".value-list li")];
      const overlap = columns.some((li) => {
        const icon = li.querySelector("svg")!.getBoundingClientRect();
        const title = li.querySelector("h3")!.getBoundingClientRect();
        return icon.bottom > title.top && icon.right > title.left;
      });
      const cropped = [
        ...document.querySelectorAll("h1,h2,h3,li,.button,p,.principles,form,.header-inner"),
      ]
        .filter((el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2)
        .map((el) => el.className || el.textContent?.slice(0, 18));
      const collapsed = [...document.images]
        .filter((img) => img.clientWidth < 1 || img.clientHeight < 1)
        .map((img) => img.src);
      return { overflow: root.scrollWidth - root.clientWidth, overlap, cropped, collapsed };
    });
    expect(audit, "Ancho " + width).toEqual({
      overflow: 0,
      overlap: false,
      cropped: [],
      collapsed: [],
    });
  }
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (img) => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0,
        ),
      )
      .toBeTruthy();
  }
});
