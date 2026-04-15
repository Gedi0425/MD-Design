// @ts-check
const { test, expect } = require("@playwright/test");
const path = require("path");

const PAGE_URL = `file://${path.resolve(__dirname, "../index.html")}`;

test.describe("Page structure", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE_URL);
  });

  test("has correct page title", async ({ page }) => {
    await expect(page).toHaveTitle("MD Design");
  });

  test("uses English as the document language", async ({ page }) => {
    const lang = await page.locator("html").getAttribute("lang");
    expect(lang).toBe("en");
  });

  test("includes a viewport meta tag", async ({ page }) => {
    const viewport = page.locator('meta[name="viewport"]');
    await expect(viewport).toHaveCount(1);
    const content = await viewport.getAttribute("content");
    expect(content).toContain("width=device-width");
  });
});

test.describe("Avatar section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE_URL);
  });

  test("displays the avatar image", async ({ page }) => {
    const avatar = page.locator("img[alt='MD Logo']");
    await expect(avatar).toBeVisible();
  });

  test("avatar image has correct src", async ({ page }) => {
    const avatar = page.locator("img[alt='MD Logo']");
    const src = await avatar.getAttribute("src");
    expect(src).toBe("MD.png");
  });

  test("avatar container is rounded", async ({ page }) => {
    const avatarContainer = page.locator(".avatar-ring");
    await expect(avatarContainer).toHaveClass(/rounded-full/);
  });

  test("avatar has floating animation", async ({ page }) => {
    const avatarContainer = page.locator(".avatar-ring");
    await expect(avatarContainer).toHaveClass(/floating/);
  });
});

test.describe("Heading and description", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE_URL);
  });

  test("displays the main heading", async ({ page }) => {
    const heading = page.locator("h1");
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText("MD Design");
  });

  test("heading is styled as bold and large text", async ({ page }) => {
    const heading = page.locator("h1");
    await expect(heading).toHaveClass(/text-3xl/);
    await expect(heading).toHaveClass(/font-bold/);
  });

  test("displays the welcome paragraph", async ({ page }) => {
    const description = page.locator("p");
    await expect(description).toBeVisible();
    await expect(description).toHaveText("Welcome to MD Design");
  });

  test("paragraph is center-aligned", async ({ page }) => {
    const description = page.locator("p");
    await expect(description).toHaveClass(/text-center/);
  });
});

test.describe("Link cards", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE_URL);
  });

  test("renders exactly four link cards", async ({ page }) => {
    const cards = page.locator(".link-card");
    await expect(cards).toHaveCount(4);
  });

  test("all link cards have the correct base styling classes", async ({
    page,
  }) => {
    const cards = page.locator(".link-card");
    const count = await cards.count();
    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      await expect(card).toHaveClass(/rounded-2xl/);
      await expect(card).toHaveClass(/bg-white\/10/);
      await expect(card).toHaveClass(/border/);
    }
  });

  test("Instagram card links to the correct URL", async ({ page }) => {
    const instagram = page.locator("a", { hasText: "Instagram" });
    await expect(instagram).toHaveAttribute(
      "href",
      "https://www.instagram.com/mddesign1"
    );
    await expect(instagram).toHaveAttribute("target", "_blank");
  });

  test("Telegram card links to the correct URL", async ({ page }) => {
    const telegram = page.locator("a", { hasText: "Telegram" });
    await expect(telegram).toHaveAttribute("href", "https://t.me/MDdesign1");
    await expect(telegram).toHaveAttribute("target", "_blank");
  });

  test("Facebook card links to the correct URL", async ({ page }) => {
    const facebook = page.locator("a", { hasText: "Facebook" });
    await expect(facebook).toHaveAttribute(
      "href",
      "https://www.facebook.com/mddesign1"
    );
    await expect(facebook).toHaveAttribute("target", "_blank");
  });

  test("Contact Us card links to the correct phone number", async ({
    page,
  }) => {
    const contact = page.locator("a", { hasText: "Contact Us" });
    await expect(contact).toHaveAttribute("href", "tel:0910259048");
  });

  test("each link card contains an SVG icon", async ({ page }) => {
    const cards = page.locator(".link-card");
    const count = await cards.count();
    for (let i = 0; i < count; i++) {
      const svg = cards.nth(i).locator("svg");
      await expect(svg).toHaveCount(1);
    }
  });

  test("each link card displays a title and subtitle", async ({ page }) => {
    const expectedCards = [
      { title: "Instagram", subtitle: "Follow our profile" },
      { title: "Telegram", subtitle: "Join our channel" },
      { title: "Facebook", subtitle: "Follow our page" },
      { title: "Contact Us", subtitle: "0910 259 048" },
    ];

    for (const expected of expectedCards) {
      const card = page.locator("a", { hasText: expected.title });
      const title = card.locator(".font-semibold");
      await expect(title).toHaveText(expected.title);
      const subtitle = card.locator(".text-sm");
      await expect(subtitle).toHaveText(expected.subtitle);
    }
  });

  test("link cards have staggered animation delays", async ({ page }) => {
    const cards = page.locator(".link-card");
    await expect(cards.nth(0)).toHaveClass(/stagger-1/);
    await expect(cards.nth(1)).toHaveClass(/stagger-2/);
    await expect(cards.nth(2)).toHaveClass(/stagger-3/);
    await expect(cards.nth(3)).toHaveClass(/stagger-4/);
  });
});

test.describe("Overall layout and styling", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE_URL);
  });

  test("body has gradient background", async ({ page }) => {
    const body = page.locator("body");
    await expect(body).toHaveClass(/gradient-bg/);
  });

  test("body text color is white", async ({ page }) => {
    const body = page.locator("body");
    await expect(body).toHaveClass(/text-white/);
  });

  test("main container is centered with max-width", async ({ page }) => {
    const container = page.locator("body > div");
    await expect(container).toHaveClass(/max-w-md/);
    await expect(container).toHaveClass(/mx-auto/);
  });

  test("main container uses flexbox column layout", async ({ page }) => {
    const container = page.locator("body > div");
    await expect(container).toHaveClass(/flex/);
    await expect(container).toHaveClass(/flex-col/);
    await expect(container).toHaveClass(/items-center/);
  });

  test("background color is black", async ({ page }) => {
    const body = page.locator("body");
    const bgColor = await body.evaluate(
      (el) => getComputedStyle(el).backgroundColor
    );
    expect(bgColor).toBe("rgb(0, 0, 0)");
  });

  test("heading text color is white", async ({ page }) => {
    const heading = page.locator("h1");
    const color = await heading.evaluate((el) => getComputedStyle(el).color);
    expect(color).toBe("rgb(255, 255, 255)");
  });

  test("uses Outfit font family", async ({ page }) => {
    const body = page.locator("body");
    const fontFamily = await body.evaluate(
      (el) => getComputedStyle(el).fontFamily
    );
    expect(fontFamily).toContain("Outfit");
  });
});
