import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import FaqAccordionSection from "./FaqAccordionSection";
import { resolveFaqOpenId } from "./faqAccordion.utils";

describe("resolveFaqOpenId", () => {
  const itemIds = ["cat-0-item-a", "cat-0-item-b"];

  it("opens the first item before any interaction", () => {
    expect(resolveFaqOpenId(null, itemIds, itemIds[0])).toBe(itemIds[0]);
  });

  it("keeps every answer closed after toggling the open one shut", () => {
    expect(resolveFaqOpenId("", itemIds, itemIds[0])).toBe("");
  });

  it("returns the selected item when it exists", () => {
    expect(resolveFaqOpenId(itemIds[1], itemIds, itemIds[0])).toBe(itemIds[1]);
  });

  it("falls back to the first item for a stale selection", () => {
    expect(resolveFaqOpenId("missing-id", itemIds, itemIds[0])).toBe(itemIds[0]);
  });
});

describe("FaqAccordionSection", () => {
  it("renders unique button and panel ids for every question", () => {
    const html = renderToString(
      <MemoryRouter>
        <FaqAccordionSection />
      </MemoryRouter>,
    );
    const buttonIds = [...html.matchAll(/id="(faq-button-[^"]+)"/g)].map(
      (match) => match[1],
    );
    const panelIds = [...html.matchAll(/id="(faq-panel-[^"]+)"/g)].map(
      (match) => match[1],
    );

    expect(buttonIds.length).toBeGreaterThan(0);
    expect(new Set(buttonIds).size).toBe(buttonIds.length);
    expect(new Set(panelIds).size).toBe(panelIds.length);
  });
});
