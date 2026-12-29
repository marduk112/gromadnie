import { describe, expect, it } from "vitest";
import type { MessageShape, Messages } from "../core";

/**
 * The Polish texts live in files of their own, so TypeScript catches a MISSING key but not one that
 * upstream has since removed or renamed. This catches those.
 */
const modules = import.meta.glob<{ default: Messages<MessageShape> }>(
  ["../messages/*.{ts,tsx}", "../../../experiments/**/messages.{ts,tsx}"],
  { eager: true },
);

describe("Polish", () => {
  it("found the modules", () => {
    expect(Object.keys(modules).length).toBeGreaterThan(100);
  });

  it.each(Object.entries(modules))("%s has the same keys as the Danish", (_path, mod) => {
    const { da, pl } = mod.default;
    expect(Object.keys(pl).sort()).toEqual(Object.keys(da).sort());
  });
});
