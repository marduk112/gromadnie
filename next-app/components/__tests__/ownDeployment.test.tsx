import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { PlaceField } from "../PlaceField";
import { GetTheApp } from "../GetTheApp";
import { SourceLink } from "../SourceLink";
import { MitidAsk } from "../WelcomePosts";
import { WIZARD_STEPS } from "@/lib/groupKinds";
import { readGrupperUrl } from "@/lib/grupperUrl";
import { SUPPORT_EMAIL } from "@/lib/support";
import { PRIVACY_CONTACT_EMAIL } from "@/lib/privacy";

/** OURS: a deployment under its own name, without upstream's apps, MitID and Danish geography. */

vi.mock("@/lib/brand", async (original) => ({
  ...(await original<typeof import("@/lib/brand")>()),
  REBRANDED: true,
  HAS_APPS: false,
  HAS_MITID: false,
  HAS_DANISH_GEO: false,
  SUPPORT_EMAIL: "pomoc@example.test",
}));

function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={new QueryClient()}>{children}</QueryClientProvider>;
}

const NONE = { baseLocation: null, point: null };

describe("a deployment of our own", () => {
  it("has no address search or map, and an event keeps its place's name", () => {
    const { rerender } = render(<PlaceField areas value={NONE} onChange={vi.fn()} />, { wrapper });
    expect(screen.queryByRole("combobox")).toBeNull();
    rerender(<PlaceField compact value={NONE} onChange={vi.fn()} header={<input aria-label="name" />} />);
    expect(screen.getByRole("textbox", { name: "name" })).toBeInTheDocument();
    expect(screen.queryByRole("combobox")).toBeNull();
  });

  it("asks for no location when a group is made, and opens no map", () => {
    expect(WIZARD_STEPS.map((s) => s.id)).not.toContain("location");
    expect(readGrupperUrl(new URLSearchParams("view=map")).view).toBe("grid");
  });

  it("advertises no app", () => {
    const { container } = render(<GetTheApp />);
    expect(container).toBeEmptyDOMElement();
  });

  it("does not ask for MitID", () => {
    const { container } = render(<MitidAsk />, { wrapper });
    expect(container).toBeEmptyDOMElement();
  });

  it("offers its source and gives its own address for help", () => {
    render(<SourceLink />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "https://github.com/marduk112/gromadnie");
    expect(SUPPORT_EMAIL).toBe("pomoc@example.test");
    expect(PRIVACY_CONTACT_EMAIL).toBe("pomoc@example.test");
  });
});
