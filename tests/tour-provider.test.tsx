import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

import { StartTourButton } from "@/components/start-tour-button";
import { TourBar, TourProvider, TOUR_STEPS } from "@/components/tour-provider";

function Harness() {
  return (
    <TourProvider>
      <StartTourButton />
      <StartTourButton compact step={5} label="Tour scoring" />
      <div data-tour="decision-matrix">Matrix panel</div>
      <TourBar />
    </TourProvider>
  );
}

beforeEach(() => {
  push.mockClear();
  Element.prototype.scrollIntoView = vi.fn();
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    callback(0);
    return 1;
  });
  vi.stubGlobal("cancelAnimationFrame", () => {});
});

describe("guided tour", () => {
  it("covers the decision loop steps", () => {
    expect(TOUR_STEPS).toHaveLength(9);
    expect(TOUR_STEPS.map((step) => step.anchor)).toContain("decision-capture");
    expect(TOUR_STEPS.map((step) => step.anchor)).toContain("decision-log");
  });

  it("starts at the portfolio and moves through steps", () => {
    render(<Harness />);
    expect(screen.queryByRole("region", { name: "Guided tour" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Start tour" }));
    expect(screen.getByText("1/9")).toBeInTheDocument();
    expect(push).toHaveBeenCalledWith("/portfolio/");

    fireEvent.click(screen.getByRole("button", { name: /Next/ }));
    expect(screen.getByText("2/9")).toBeInTheDocument();
    expect(push).toHaveBeenCalledWith("/products/phone-orbit-2028/");

    fireEvent.click(screen.getByRole("button", { name: /Back/ }));
    expect(screen.getByText("1/9")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Skip tour" }));
    expect(screen.queryByRole("region", { name: "Guided tour" })).not.toBeInTheDocument();
  });

  it("launches at a context step and highlights its anchor", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Tour scoring" }));

    expect(screen.getByText("6/9")).toBeInTheDocument();
    expect(screen.getByText("Tune the decision")).toBeInTheDocument();
    expect(screen.getByText("Matrix panel")).toHaveAttribute("data-tour-active", "true");
    expect(push).toHaveBeenCalledWith("/brief/phone-orbit-2028/#full");
  });

  it("supports keyboard navigation outside form fields", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Start tour" }));

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByText("2/9")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(screen.getByText("1/9")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("region", { name: "Guided tour" })).not.toBeInTheDocument();
  });
});
