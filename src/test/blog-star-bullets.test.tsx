import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import BlogPostPage from "@/pages/BlogPost";

// 22 Dec 2026: eight posts write bullets as "* " and showed raw asterisks on the page.
describe("blog bullets", () => {
  it("'* ' lines render as list items, not as text with an asterisk", () => {
    const { container } = render(
        <MemoryRouter initialEntries={["/blog/roof-insurance-claim-process"]}>
          <Routes><Route path="/blog/:slug" element={<BlogPostPage />} /></Routes>
        </MemoryRouter>
    );
    expect(container.querySelectorAll("ul.article-list > li").length).toBeGreaterThan(40);
    expect([...container.querySelectorAll("p")].filter((p) => /^\s*\* /.test(p.textContent ?? ""))).toHaveLength(0);
  });

  it("the template accepts both bullet styles", () => {
    expect(readFileSync("src/pages/BlogPost.tsx", "utf8")).toContain("/^[-*] /.test(line)");
  });
});
