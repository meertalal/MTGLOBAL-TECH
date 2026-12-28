import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import FaqHero from "./FaqHero";

describe("FaqHero", () => {
  it("renders FAQ content, background image, and contact links", () => {
    const html = renderToString(
      <MemoryRouter>
        <FaqHero />
      </MemoryRouter>,
    );
    const text = html
      .replace(/<[^>]+>/g, " ")
      .replace(/&#x27;/g, "'")
      .replace(/\s+/g, " ");

    expect(text).toContain("Frequently Asked Questions");
    expect(text).toContain("QUESTIONS?");
    expect(text).toContain("ANSWERED");
    expect(text).toContain("we're here to help");
    expect(text).toContain("Contact Us");
    expect(text).toContain("Ask a Question");
    expect(text).toContain("Quick Answers");
    expect(text).toContain("Transparent Process");
    expect(text).toContain("Friendly Support");
    expect(html).toContain(
      'src="/image/background-image/global-network-wave-background.webp"',
    );
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="/contact#book-a-call"');
  });
});
