// Keep the exact pin when an external Deno program imports this helper without our config.
// deno-lint-ignore no-import-prefix
import * as playwright from "npm:playwright-core@1.62.1";
type Browser = playwright.Browser;
const { chromium, firefox, webkit } = playwright;

const engines = { chromium, firefox, webkit };
const endpoints = {
  unix:
    "ws+unix:///Volumes/Dev/Machines/localhost/Services/playwright-dev-server/run/playwright-dev-server.sock:/",
  tcp: "ws://127.0.0.1:4445/",
};

/** Own one connection. The callback owns its contexts and must finish captures before returning. */
export async function withBrowser<T>(
  engine: keyof typeof engines,
  use: (browser: Browser) => Promise<T>,
  transport: keyof typeof endpoints = "unix",
): Promise<T> {
  const browser = await engines[engine].connect(endpoints[transport], {
    timeout: 15_000,
  });
  try {
    return await use(browser);
  } finally {
    await browser.close();
  }
}
