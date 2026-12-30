import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { buildServer } from "../src/server.ts";
import { GrantRefused, setSiteAdmin } from "../tools/grant-admin/grant.ts";
import { as, createSignedInUser, signIn } from "./auth-helpers.ts";
import { admin, createUser, truncateAll } from "./factories.ts";

/** OURS: `pnpm admin:grant`, the only way a fresh deployment gets its first site admin. */
let app: FastifyInstance;

beforeAll(async () => {
  app = await buildServer();
  await app.ready();
});
beforeEach(truncateAll);
afterAll(async () => {
  await truncateAll();
  await app.close();
});

async function isAdmin(id: number): Promise<boolean> {
  const [row] = await admin<{ admin: boolean }[]>`SELECT admin FROM users WHERE id = ${id}`;
  return row!.admin;
}

async function emailOf(id: number): Promise<string> {
  const [row] = await admin<{ email: string }[]>`SELECT email FROM users WHERE id = ${id}`;
  return row!.email;
}

/** A new session each time: a GET on an old one may answer from the session cache for a few seconds. */
async function statsStatus(email: string): Promise<number> {
  const session = await signIn(app, email);
  return (await as(app, session, { url: "/api/v1/admin/stats" })).statusCode;
}

describe("pnpm admin:grant", () => {
  it("opens the admin routes to the account, and closes them again", async () => {
    const person = await createSignedInUser();
    const other = await createUser();
    const email = await emailOf(person.id);
    expect(await statsStatus(email)).toBe(403);

    const granted = await setSiteAdmin(admin, `  ${email.toUpperCase()} `, true);
    expect(granted).toMatchObject({ email, admin: true, changed: true, hasTwoStep: false, admins: 1 });
    expect(await statsStatus(email)).toBe(200);

    expect(await setSiteAdmin(admin, email, true)).toMatchObject({ changed: false, admins: 1 });
    expect(await setSiteAdmin(admin, await emailOf(other.id), true)).toMatchObject({ changed: true, admins: 2 });
    expect(await setSiteAdmin(admin, email, false)).toMatchObject({ admin: false, changed: true, admins: 1 });
    expect(await statsStatus(email)).toBe(403);
  });

  it("refuses an unknown e-mail", async () => {
    await expect(setSiteAdmin(admin, "nobody@example.test", true)).rejects.toBeInstanceOf(GrantRefused);
  });

  it.each([
    ["deleted", { deletedAt: new Date() }],
    ["deactivated", { active: false }],
    ["not activated", { staged: true }],
    ["a bot", { isBot: true }],
  ])("refuses an account that is %s, and writes nothing", async (_what, overrides) => {
    const user = await createUser(overrides);
    const email = await emailOf(user.id);
    await expect(setSiteAdmin(admin, email, true)).rejects.toBeInstanceOf(GrantRefused);
    expect(await isAdmin(user.id)).toBe(false);
  });

  it("refuses an organisation's account", async () => {
    const user = await createUser();
    await admin`UPDATE users SET is_organisation = true WHERE id = ${user.id}`;
    await expect(setSiteAdmin(admin, await emailOf(user.id), true)).rejects.toThrow("organisation");
    expect(await isAdmin(user.id)).toBe(false);
  });

  it("takes the powers from an account that has since been deactivated", async () => {
    const user = await createUser({ admin: true, active: false });
    expect(await setSiteAdmin(admin, await emailOf(user.id), false)).toMatchObject({ admin: false, changed: true, admins: 0 });
  });
});
