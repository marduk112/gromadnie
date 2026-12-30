/**
 * OURS: who is a site admin (`users.admin`), set from outside the app. Nothing in the service does
 * it, so without this a fresh deployment has no first admin. `main.ts` is the command; this is the
 * work, on the OWNER connection (RLS lets no viewer make themselves one).
 */
import type postgres from "postgres";

export class GrantRefused extends Error {}

export interface GrantResult {
  email: string;
  admin: boolean;
  /** False: the account already was what was asked for. */
  changed: boolean;
  /** Without it the powers stay off once two-step is required (src/auth/session.ts `staffLockOf`). */
  hasTwoStep: boolean;
  /** Site admins who can sign in, after the change. */
  admins: number;
}

export async function setSiteAdmin(sql: postgres.Sql, email: string, admin: boolean): Promise<GrantResult> {
  return sql.begin(async (tx) => {
    const [user] = await tx<
      { id: string; email: string; admin: boolean; gone: boolean; active: boolean; staged: boolean; bot: boolean; organisation: boolean; two_step: boolean }[]
    >`
      SELECT id, email, admin, deleted_at IS NOT NULL AS gone, active, staged, is_bot AS bot,
             is_organisation AS organisation, app_has_two_step(id) AS two_step
        FROM users WHERE lower(email) = lower(${email.trim()}) FOR UPDATE`;
    if (!user) throw new GrantRefused(`No account has the e-mail ${email}. The person signs up first.`);
    // Taking the powers away is never refused: whatever the account has become.
    if (admin) {
      const why = user.gone ? "is deleted"
        : !user.active ? "is deactivated"
        : user.staged ? "is not activated yet"
        : user.bot ? "is a bot"
        : user.organisation ? "is an organisation's account"
        : null;
      if (why) throw new GrantRefused(`The account ${user.email} ${why}.`);
    }
    if (user.admin !== admin) await tx`UPDATE users SET admin = ${admin} WHERE id = ${user.id}`;
    const [count] = await tx<{ n: number }[]>`
      SELECT count(*)::int AS n FROM users WHERE admin AND deleted_at IS NULL AND active`;
    return { email: user.email, admin, changed: user.admin !== admin, hasTwoStep: user.two_step, admins: count!.n };
  }) as Promise<GrantResult>;
}
