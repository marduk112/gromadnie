import { describe, expect, it } from "vitest";
import { rebrandSides, rebrandText } from "../../brand";

describe("rebrandText", () => {
  it("keeps the endings of Danish and Greenlandic", () => {
    expect(rebrandText("Thetas regler på Theta", "da", "Nowa")).toBe("Nowas regler på Nowa");
    expect(rebrandText("Thetami", "kl", "Nowa")).toBe("Nowami");
  });

  it("gives every Polish form the one name", () => {
    expect(rebrandText("Theta, Thety, Thetę, Thetą, w Thecie", "pl", "Nowa")).toBe("Nowa, Nowa, Nowa, Nowa, w Nowa");
  });

  it("leaves addresses and the upstream repository's name alone", () => {
    expect(rebrandText("support@theta.dk, osogdata/theta", "pl", "Nowa")).toBe("support@theta.dk, osogdata/theta");
  });
});

describe("rebrandSides", () => {
  it("renames strings and what message functions return", () => {
    const sides = rebrandSides({ da: { a: "Theta", b: (n: number) => `${n} på Theta` } }, "Nowa");
    expect(sides.da.a).toBe("Nowa");
    expect(sides.da.b(2)).toBe("2 på Nowa");
  });

  it("leaves what a message function was given: a group may be called Theta", () => {
    const sides = rebrandSides(
      { da: { join: (name: string) => `Velkommen til ${name} på Theta`, all: (names: string[]) => names.join(", ") } },
      "Nowa",
    );
    expect(sides.da.join("Theta Klubben")).toBe("Velkommen til Theta Klubben på Nowa");
    expect(sides.da.all(["Theta", "The Band"])).toBe("Theta, The Band");
  });

  it("changes nothing while the name is upstream's", () => {
    const sides = { da: { a: "Theta" } };
    expect(rebrandSides(sides, "Theta")).toBe(sides);
  });
});
