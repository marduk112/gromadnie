import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { MessageShape, Messages } from "../src/lib/i18n.ts";

/**
 * The Polish texts live in files of their own, so TypeScript catches a MISSING key but not one that
 * upstream has since removed or renamed. This catches those.
 */
const directory = new URL("../src/messages/", import.meta.url);
const files = [
  ...readdirSync(directory).filter((f) => f.endsWith(".ts")).map((f) => new URL(f, directory)),
  new URL("../src/experiments/messenger-import/messages.ts", import.meta.url),
];

describe("Polish", () => {
  it.each(files.map((f) => [f.pathname.split("/src/")[1]!, f.href]))("%s has the same keys as the Danish", async (_name, href) => {
    const { default: m } = (await import(href)) as { default: Messages<MessageShape> };
    expect(Object.keys(m.pl).sort()).toEqual(Object.keys(m.da).sort());
  });
});
