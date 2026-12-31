import React from "react";
import { describe, expect, it } from "vitest";
import { render, fireEvent, cleanup } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import Hero from "@/components/sections/hero";
import Problem from "@/components/sections/problem";
import Security from "@/components/sections/security";
import FAQ from "@/components/sections/faq";
import HowItWorks from "@/components/sections/how-it-works";
import HomeMotion from "@/components/ui/home-motion";
import { seededRandom } from "@/lib/ambient-animation";
import messages from "@/messages/en.json";

function renderLandingSection(child: React.ReactNode) {
  const html = renderToStaticMarkup(
    <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
      <HomeMotion>{child}</HomeMotion>
    </NextIntlClientProvider>,
  );
  return new DOMParser().parseFromString(html, "text/html");
}

describe("landing performance invariants", () => {
  it("renders hero content immediately without hiding the heading", () => {
    const doc = renderLandingSection(<Hero />);
    const heading = doc.querySelector("h1")!;
    expect(heading.textContent).toContain("Smart Suggestions.");
    expect(heading.style.opacity).not.toBe("0");
    expect(doc.querySelector('#product a[href="https://app.truopt.ai"]')).not.toBeNull();
    expect(doc.querySelectorAll("#product [data-particle]")).toHaveLength(48);
  });

  it("reserves the native demo player's aspect ratio without eager video loading", () => {
    const doc = renderLandingSection(<HowItWorks />);
    const video = doc.querySelector("video")!;
    expect(video.getAttribute("preload")).toBe("none");
    expect(video.getAttribute("controls")).not.toBeNull();
    expect(video.getAttribute("width")).toBe("1920");
    expect(video.getAttribute("height")).toBe("1080");
    expect(video.querySelector("source")?.getAttribute("src")).toBe("/demo.mp4");
  });

  it("server renders below-fold meaningful content without JS-hidden markup", () => {
    const doc = renderLandingSection(<><Problem /><HowItWorks /><Security /></>);
    expect(doc.querySelector("#problem h2")?.textContent).toBeTruthy();
    expect(doc.querySelector("#security h2")?.textContent).toBeTruthy();
    expect(doc.querySelectorAll('[data-reveal-state="pending"]')).toHaveLength(0);
  });

  it("keeps only one FAQ answer expanded with the original button interaction", () => {
    const ui = render(
      <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
        <FAQ />
      </NextIntlClientProvider>,
    );
    const buttons = ui.getAllByRole("button");
    expect(buttons).toHaveLength(9);
    fireEvent.click(buttons[0]);
    expect(buttons[0].getAttribute("aria-expanded")).toBe("true");
    const first = ui.container.querySelector("#faq-answer-0");
    expect(first?.getAttribute("aria-hidden")).toBe("false");
    fireEvent.click(buttons[1]);
    expect(buttons[0].getAttribute("aria-expanded")).toBe("false");
    expect(buttons[1].getAttribute("aria-expanded")).toBe("true");
    expect(first?.getAttribute("aria-hidden")).toBe("true");
    fireEvent.click(buttons[1]);
    expect(buttons[1].getAttribute("aria-expanded")).toBe("false");
    cleanup();
  });

  it("preserves deterministic decorative particle positions during hydration", () => {
    const first = seededRandom(12345);
    const second = seededRandom(12345);
    for (let i = 0; i < 100; i++) expect(first()).toBe(second());
  });
});
