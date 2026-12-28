import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import PricingHero from "./PricingHero";

describe("PricingHero", () => {
  it("renders the pricing hero content, background image, and working links", () => {
    const html = renderToString(
      <MemoryRouter>
        <PricingHero />
      </MemoryRouter>,
    );
    const text = html
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");

    expect(text).toContain("Pricing &amp; Packages");
    expect(text).toContain("FLEXIBLE");
    expect(text).toContain("PRICING");
    expect(text).toContain("for your project");
    expect(text).toContain("Transparent, competitive, and tailored");
    expect(text).toContain("Get a Free Quote");
    expect(text).toContain("View Packages");
    expect(text).toContain("Clear &amp; Transparent");
    expect(text).toContain("Fast Delivery");
    expect(text).toContain("Quality Guaranteed");
    expect(html).toContain(
      'src="/image/background-image/all-hero-section.webp"',
    );
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="/#pricing"');
  });
});
