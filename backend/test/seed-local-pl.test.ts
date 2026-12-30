import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildServer } from "../src/server.ts";
import * as world from "../tools/seed-local/data.pl.ts";
import { seedLocal } from "../tools/seed-local/seed.ts";
import { signIn } from "./auth-helpers.ts";
import { admin, truncateAll } from "./factories.ts";

/** OURS: the Polish demo still loads through the real API, and hides what it says it hides. */
const urls = [process.env.DATABASE_ADMIN_URL!, process.env.DATABASE_URL!];
let app: FastifyInstance;

beforeAll(async () => {
  app = await buildServer();
  await app.ready();
});

afterAll(async () => {
  const [row] = await admin<{ db: string }[]>`SELECT current_database() AS db`;
  await admin.unsafe(`COMMENT ON DATABASE "${row!.db}" IS NULL`);
  await truncateAll();
  await app.close();
});

/** What `email` sees: the text of their feed, and the answer to a path under one of the groups. */
async function view(email: string) {
  const session = await signIn(app, email, world.PASSWORD);
  const get = (url: string) => app.inject({ method: "GET", url: `/api/v1${url}`, headers: { cookie: session.cookie } });
  const groupId = async (name: string) => {
    const [row] = await admin<{ id: number }[]>`SELECT id FROM groups WHERE name = ${name}`;
    return Number(row!.id);
  };
  return {
    feed: (await get("/feed")).body,
    group: async (key: string, path = "") => get(`/groups/${await groupId(world.GROUPS[key]!.name)}${path}`),
    search: async (q: string) => (await get(`/search?q=${encodeURIComponent(q)}`)).body,
  };
}

describe("the Polish demo data", () => {
  it("loads, and the chair sees the association but not the surprise for them", async () => {
    const summary = await seedLocal(app, admin, urls, { world });
    expect(summary).toEqual({
      users: Object.keys(world.USERS).length,
      groups: Object.keys(world.GROUPS).length,
      posts: world.POSTS.length,
      events: world.EVENTS.length,
      conversations: world.CONVERSATIONS.length,
    });

    const chair = await view(world.USERS.halina.email);
    expect(chair.feed).toContain("Walne zebranie");
    expect(chair.feed).not.toContain("Kto co przygotowuje");
    // Upstream shows a hidden group's name and description to whoever has its link, and nothing else.
    expect((await chair.group("niespodzianka", "/posts")).statusCode).toBe(404);
    expect((await chair.group("niespodzianka", "/members")).statusCode).toBe(404);
    expect(await chair.search("Niespodzianka")).not.toContain("Niespodzianka dla");

    const member = await view(world.USERS.tomek.email);
    expect(member.feed).toContain("Kto co przygotowuje");
    expect(member.feed).not.toContain("Protokół z posiedzenia");
  });
});
