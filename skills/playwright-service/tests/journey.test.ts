/// <reference lib="dom" />
import assert from "node:assert/strict";
import { withBrowser } from "../scripts/session.ts";
import { html, url } from "./fixtures/journey.ts";

for (const engine of ["chromium", "firefox", "webkit"] as const) {
  Deno.test(`${engine}: keyboard, recovery, isolation, reflow and evidence`, async () => {
    const tmp = await Deno.makeTempDir();
    try {
      const closed = await withBrowser(engine, async (browser) => {
        const context = await browser.newContext({
          viewport: { width: 640, height: 360 },
        });
        try {
          context.setDefaultTimeout(5000);
          await context.route(
            url,
            (route) => route.fulfill({ contentType: "text/html", body: html }),
          );
          await context.tracing.start({ screenshots: true, snapshots: true });
          const page = await context.newPage();
          await page.goto(url);
          const title = page.getByRole("textbox", { name: "Title" });
          const save = page.getByRole("button", { name: "Save" });
          await page.keyboard.press("Tab");
          assert(await title.evaluate((e) => e === document.activeElement));
          await page.keyboard.press("Tab");
          if (
            engine === "webkit" &&
            await page.evaluate(() => document.activeElement === document.body)
          ) {
            console.log("WebKit skipped Save on Tab; checking Option+Tab");
            await page.keyboard.press("Tab");
            assert(await title.evaluate((e) => e === document.activeElement));
            await page.keyboard.press("Alt+Tab");
          }
          assert(await save.evaluate((e) => e === document.activeElement));
          await page.keyboard.press("Enter");
          await page.getByText("Enter a title", { exact: true }).waitFor();
          await title.fill("Example");
          await save.click();
          await page.getByText("Saved Example", { exact: true }).waitFor();
          assert.equal(await page.getByRole("alert").textContent(), "");
          assert.match(
            await page.locator("body").ariaSnapshot(),
            /Saved Example/,
          );
          await page.reload();
          assert.equal(await title.inputValue(), "Example");
          const overflow = () =>
            page.evaluate(() =>
              document.documentElement.scrollWidth - innerWidth
            );
          assert.equal(await overflow(), 0);
          await page.setViewportSize({ width: 320, height: 360 });
          assert.equal(await overflow(), 160);
          const png = await page.screenshot();
          const image = new DataView(
            png.buffer,
            png.byteOffset,
            png.byteLength,
          );
          assert.equal(image.getUint32(0), 0x89504e47);
          assert.equal(image.getUint32(16), 320);
          assert.equal(image.getUint32(20), 360);
          await context.tracing.stop({ path: `${tmp}/trace.zip` });
          const trace = await Deno.readFile(`${tmp}/trace.zip`);
          assert(new TextDecoder().decode(trace).includes("trace.trace"));
        } finally {
          await context.close();
        }
        const other = await browser.newContext();
        try {
          await other.route(
            url,
            (route) => route.fulfill({ contentType: "text/html", body: html }),
          );
          const page = await other.newPage();
          await page.goto(url, { timeout: 5000 });
          assert.equal(
            await page.getByLabel("Title").inputValue({ timeout: 5000 }),
            "",
          );
        } finally {
          await other.close();
        }
        return () => !browser.isConnected();
      });
      assert(closed());
    } finally {
      await Deno.remove(tmp, { recursive: true });
    }
  });
}

Deno.test("chromium: callback failure closes only the owned connection", async () => {
  let disconnected = false;
  await assert.rejects(
    withBrowser("chromium", (browser) => {
      browser.on("disconnected", () => {
        disconnected = true;
      });
      return Promise.reject(new Error("synthetic callback failure"));
    }),
    /synthetic callback failure/,
  );
  assert(disconnected);
});
