import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import stripR, { config } from "../../netlify/edge-functions/strip-r-param";

// SEO fix list, 14 Dec 2026: the "?_r=" _redirects rule looped on production
// (Netlify keeps the query string on the target). The edge function does it instead.
describe("?_r= cache-buster URLs", () => {
  it("301 once to the same URL without _r, keeping other parameters", async () => {
    const res = (await stripR(new Request("https://highlandernc.com/roofing?_r=abc")))!;
    expect(res.status).toBe(301);
    expect(res.headers.get("Location")).toBe("/roofing");
    const keep = (await stripR(new Request("https://highlandernc.com/blog?q=gutters&_r=1")))!;
    expect(keep.headers.get("Location")).toBe("/blog?q=gutters");
    expect((await stripR(new Request("https://highlandernc.com/?_r=1")))!.headers.get("Location")).toBe("/");
  });

  it("leave every other URL alone (the clean target can never loop)", async () => {
    expect(await stripR(new Request("https://highlandernc.com/roofing"))).toBeUndefined();
    expect(await stripR(new Request("https://highlandernc.com/blog?q=gutters"))).toBeUndefined();
  });

  it("is wired up for every path, and no _redirects rule matches on _r", () => {
    expect(config.path).toBe("/*");
    expect(readFileSync("netlify.toml", "utf8")).toMatch(/function = "strip-r-param"/);
    expect(readFileSync("public/_redirects", "utf8")).not.toMatch(/^\/\*\s+_r=/m);
  });
});
