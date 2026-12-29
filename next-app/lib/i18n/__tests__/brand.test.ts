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

  it("sends nobody to their mailboxes or their site", () => {
    // Without the variables of a deployment: the placeholders, which reach nobody.
    const out = rebrandText("support@theta.dk, admin@theta.dk, app.theta.dk/profil/123", "pl", "Nowa");
    expect(out).not.toContain("theta.dk");
    expect(out).toContain("/profil/123");
  });

  it("leaves the upstream repository's name alone, and everything while the name is theirs", () => {
    expect(rebrandText("osogdata/theta", "pl", "Nowa")).toBe("osogdata/theta");
    expect(rebrandText("support@theta.dk", "da", "Theta")).toBe("support@theta.dk");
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

  it("renames the words a message puts inside a link", () => {
    const sides = rebrandSides({ da: { intro: (link: (text: string) => string) => `Læs ${link("Thetas politik")}.` } }, "Nowa");
    expect(sides.da.intro((text) => `<a>${text}</a>`)).toBe("Læs <a>Nowas politik</a>.");
  });

  it("leaves an address somebody typed", () => {
    const sides = rebrandSides({ da: { to: (address: string) => `Sendt til ${address}` } }, "Nowa");
    expect(sides.da.to("anne@theta.dk support@theta.dk")).toBe("Sendt til anne@theta.dk support@theta.dk");
  });

  it("changes nothing while the name is upstream's", () => {
    const sides = { da: { a: "Theta" } };
    expect(rebrandSides(sides, "Theta")).toBe(sides);
  });
});
