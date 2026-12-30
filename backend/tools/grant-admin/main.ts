/**
 * OURS: make an account a site admin, or take that away.
 *
 *   pnpm admin:grant <e-mail>
 *   pnpm admin:grant <e-mail> --revoke
 *
 * In the image (no pnpm there):
 *   node --experimental-strip-types tools/grant-admin/main.ts <e-mail>
 *
 * Needs DATABASE_ADMIN_URL, and DATABASE_CA_FILE where the database asks for TLS.
 */
import { parseArgs } from "node:util";
import postgres from "postgres";
import { databaseSsl } from "../../src/db/tls.ts";
import { GrantRefused, setSiteAdmin } from "./grant.ts";

const USAGE = "Usage: admin:grant <e-mail> [--revoke]";

let email: string;
let revoke: boolean;
try {
  const { values, positionals } = parseArgs({ options: { revoke: { type: "boolean", default: false } }, allowPositionals: true });
  if (positionals.length !== 1) throw new Error();
  email = positionals[0]!;
  revoke = values.revoke;
} catch {
  console.error(USAGE);
  process.exit(1);
}

const url = process.env.DATABASE_ADMIN_URL;
if (!url) {
  console.error("DATABASE_ADMIN_URL is not set: the owner connection, not the app's.");
  process.exit(1);
}

const sql = postgres(url, { max: 1, prepare: false, ssl: databaseSsl(), onnotice: () => {} });
let exitCode = 0;
try {
  const r = await setSiteAdmin(sql, email, !revoke);
  const state = r.admin ? "is a site admin" : "is not a site admin";
  console.log(`${r.email} ${r.changed ? "now " : "already "}${state}. Site admins: ${r.admins}.`);
  if (r.admin && !r.hasTwoStep) {
    console.log(
      "This account has no two-step sign-in. Once THETA_TWO_STEP_FROM is set and that day has come,\n" +
        "the admin powers stay off until the person sets it up.",
    );
  }
  if (r.admins === 0) console.log("Nobody is a site admin now.");
} catch (error) {
  console.error(error instanceof GrantRefused ? `Nothing was changed. ${error.message}` : error);
  exitCode = 1;
} finally {
  await sql.end();
}
process.exit(exitCode);
