import { withBrowser } from "./session.ts";

const [engine = "chromium", transport = "unix"] = Deno.args;
if (
  Deno.args.length > 2 ||
  (engine !== "chromium" && engine !== "firefox" && engine !== "webkit") ||
  (transport !== "unix" && transport !== "tcp")
) {
  console.error("Usage: smoke.ts [chromium|firefox|webkit] [unix|tcp]");
  Deno.exit(2);
}

// A stalled remote newPage or close has no per-call timeout. Exiting this
// standalone probe disconnects its transport without touching other clients.
let stage = "connect";
const deadline = setTimeout(() => {
  console.error(
    `FAIL ${engine}/${transport} at ${stage}: 45s probe deadline exceeded`,
  );
  Deno.exit(1);
}, 45_000);
try {
  const version = await withBrowser(engine, async (browser) => {
    stage = "context";
    const context = await browser.newContext();
    try {
      stage = "page";
      const page = await context.newPage();
      stage = "evaluate";
      if (await page.evaluate(() => 6 * 7) !== 42) {
        throw new Error("unexpected evaluation result");
      }
      stage = "close context";
      return browser.version();
    } finally {
      await context.close();
      if (stage === "close context") stage = "disconnect";
    }
  }, transport);
  console.log(
    `ok ${engine}/${transport} ${version}: connected, evaluated and closed`,
  );
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(
    `FAIL ${engine}/${transport} at ${stage}: ${message.split("\n")[0]}`,
  );
  Deno.exitCode = 1;
} finally {
  clearTimeout(deadline);
}
