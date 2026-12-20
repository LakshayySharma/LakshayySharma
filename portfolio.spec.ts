import { test, expect } from "@playwright/test";
const url = process.env.PORTFOLIO_URL ?? "http://localhost:3000";
test("analytics connects each sample action to an event and decision", async ({ page }) => {
  await page.goto(url + "/#analytics", { waitUntil: "networkidle" });
  const demo = page.locator("#analytics .analytics");
  for (const [action, event, insight] of [
    ["Add to cart", "add_to_cart", "1,000 shoppers"],
    ["Start checkout", "begin_checkout", "380 shoppers"],
    ["Purchase", "purchase", "140 shoppers"],
  ]) {
    const button = demo.getByRole("button", { name: new RegExp(action) });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(demo.locator("code strong")).toHaveText(event);
    await expect(demo.locator("p")).toContainText(insight);
  }
});
test("portrait stays clear and Solveda leads the story", async ({ page }) => {
  await page.goto(url, { waitUntil: "networkidle" });
  await expect(page.locator("#hero")).toContainText(
    "Solveda, a Saksoft company",
  );
  await expect(page.locator("#stage canvas")).toBeHidden();
  await page.getByText("Scroll to explore").click();
  await expect(page.locator("#challenge")).toContainText("Next.js");
  await page.getByText("Debugging production").click();
  await expect(page.locator("#solution h2")).toBeInViewport();
  await expect(page.locator("#solution")).toContainText("Redux");
});
test("chapter shortcuts, sample interview and résumé", async ({ page }) => {
  await page.goto(url + "/#projects", { waitUntil: "networkidle" });
  await expect(page.locator("#projects h2")).toBeInViewport();
  await page.keyboard.press("Control+k");
  await page.getByRole("dialog").getByText("LaxMock").click();
  await expect(page.locator("#laxmock h2")).toBeFocused();
  await page.getByText("Show answer").click();
  await page.getByText("See follow-up").click();
  await expect(page.getByText(/report progress/)).toBeVisible();
  await page.getByText("Replay").click();
  await expect(page.getByText("Show answer")).toBeVisible();
  const pdf = await page.request.get(url + "/Lakshay_Sharma_Resume.pdf");
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});
for (const width of [360, 768, 1440]) {
  test("accessible static layout at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("#stage canvas")).toBeHidden();
    const overlay = await page
      .locator(".portrait")
      .evaluate((el) => getComputedStyle(el, "::after").content);
    expect(overlay).toBe("none");
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    await page.getByText("View work").click();
    await expect(page.locator("#projects h2")).toBeInViewport();
    await page.locator(".talk").click();
    await expect(page.locator("#contact .button")).toBeInViewport();
    const back = page.locator("footer a");
    const bounds = await back.boundingBox();
    const actions = await page.locator("#contact .actions").boundingBox();
    expect(bounds!.y).toBeGreaterThan(actions!.y + actions!.height);
    await back.click();
    await expect(page.locator("h1")).toBeInViewport();
  });
}

test("explore the Solveda results", async ({ page }) => {
  await page.goto(url + "/#challenge", { waitUntil: "networkidle" });
  const press = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await press("Client");
  await expect(page.getByText("Interactive controls", { exact: true })).toBeVisible();
  await press("Server");
  await expect(page.getByText("Product content")).toBeVisible();
  const chart = page.locator("#solution .trace");
  for (let cycle = 0; cycle < 2; cycle++) {
    await press("Before");
    await expect(chart.locator("circle")).toHaveCount(4);
    await expect(page.getByText("Every 30 minutes", { exact: true })).toBeVisible();
    await press("After");
    await expect(page.getByText("Almost none in a sprint")).toBeVisible();
    await expect(chart.locator("circle")).toHaveCount(0);
    await expect(chart.locator("g")).toHaveCSS("clip-path", "none");
    await expect(chart.locator("g path")).toHaveCSS("stroke-dasharray", "none");
  }
  await press("Mobile");
  await expect(page.locator(".dial strong")).toHaveText("+27");
  await press("Desktop");
  await expect(page.locator(".dial strong")).toHaveText("+34");
  await press("Wallet");
  await expect(page.getByText(/Ready for review/)).toBeVisible();
  await press("Manual");
  await expect(page.getByText(/Enter address/)).toBeVisible();
});
