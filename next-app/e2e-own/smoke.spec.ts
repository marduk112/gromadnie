import { expect, test, type Browser, type Page } from "@playwright/test";

/**
 * OURS: the walk an association takes on its first day, on this deployment's configuration
 * (Gromadnie, Polish, upstream's seeded people). Run with `scripts/e2e-own.sh`.
 */

const PASSWORD = "theta-test-1234";
const run = Date.now().toString(36);
const GROUP = `Test dymny ${run}`;
const POST = `Zebranie w piwnicy ${run}`;
const COMMENT = `Przyniosę klucze ${run}`;
const EVENT = `Sprzątanie podwórka ${run}`;

async function signIn(browser: Browser, email: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  // Filled before React is there, the field is emptied again.
  await page.goto("/login", { waitUntil: "networkidle" });
  await page.getByRole("textbox", { name: "E-mail" }).fill(email);
  await page.getByRole("textbox", { name: "Hasło" }).fill(PASSWORD);
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.waitForURL(/\/(feed|velkommen)/);
  return page;
}

test.describe.serial("first day of an association", () => {
  /** The chair, and somebody who is not in the group yet. */
  let mette: Page;
  let anne: Page;
  let groupPath: string;
  let eventPath: string;
  const pageErrors: string[] = [];

  test.beforeAll(async ({ browser }) => {
    mette = await signIn(browser, "mette@theta.test");
    anne = await signIn(browser, "anne@theta.test");
    for (const page of [mette, anne]) page.on("pageerror", (e) => pageErrors.push(`${page.url()}: ${e.message}`));
  });

  test.afterAll(async () => {
    await mette?.context().close();
    await anne?.context().close();
  });

  test("the login page carries our name and offers the source", async ({ page }) => {
    await page.goto("/login");
    await expect(page).toHaveTitle(/Gromadnie/);
    await expect(page.getByRole("link", { name: "Kod źródłowy" })).toHaveAttribute("href", /gromadnie/);
    await expect(page.locator("body")).not.toContainText(/Theta|MitID/);
  });

  test("the chair makes a private group", async () => {
    await mette.goto("/grupper/opret");
    await mette.locator("label", { hasText: "Szybka konfiguracja" }).first().click();
    await mette.getByPlaceholder("Nadaj grupie nazwę").fill(GROUP);
    await mette.getByRole("button", { name: "Więcej ustawień" }).click();
    await expect(mette.getByText("Lokalizacja")).toHaveCount(0);
    await expect(mette.getByRole("radio", { name: /Prywatna/ })).toBeChecked();
    await mette.getByRole("button", { name: "Utwórz grupę" }).click();
    await mette.waitForURL(/\/grupper\/\d+$/);
    groupPath = new URL(mette.url()).pathname;
    await expect(mette.getByRole("heading", { name: GROUP, level: 1 })).toBeVisible();
  });

  test("the chair writes a post", async () => {
    await mette.getByRole("button", { name: "Utwórz nowy post w grupie" }).click();
    const dialog = mette.getByRole("dialog", { name: "Utwórz post" });
    await dialog.getByRole("textbox", { name: "Napisz post" }).fill(POST);
    await dialog.getByRole("button", { name: "Opublikuj" }).click();
    await expect(dialog).toBeHidden();
    await expect(mette.getByText(POST)).toBeVisible();
  });

  test("an outsider does not see it, and asks to join", async () => {
    await anne.goto(groupPath);
    await expect(anne.getByRole("heading", { name: "Grupa prywatna" })).toBeVisible();
    await expect(anne.getByText(POST)).toHaveCount(0);
    await anne.getByRole("button", { name: "Poproś o dołączenie" }).click();
    await expect(anne.getByRole("button", { name: "Prośba wysłana" })).toBeVisible();
  });

  test("the chair lets them in", async () => {
    await mette.goto(`${groupPath}/admin/anmodninger`);
    await mette.getByRole("button", { name: "Zatwierdź: Anne Larsen" }).click();
    await expect(mette.getByRole("button", { name: "Zatwierdź: Anne Larsen" })).toHaveCount(0);
  });

  test("the new member reads the post and comments, and the chair sees it", async () => {
    await anne.goto(groupPath);
    await expect(anne.getByText(POST)).toBeVisible();
    await anne.getByRole("textbox", { name: "Napisz komentarz" }).fill(COMMENT);
    await anne.getByRole("button", { name: "Wyślij komentarz" }).click();
    await expect(anne.getByText(COMMENT)).toBeVisible();
    await mette.goto(groupPath);
    await expect(mette.getByText(COMMENT)).toBeVisible();
  });

  test("the chair announces a group event, with the place typed in", async () => {
    await mette.goto("/begivenheder/opret");
    await mette.getByRole("textbox", { name: "Nazwa *" }).fill(EVENT);
    await mette.getByRole("radio", { name: "Wydarzenie grupy" }).check();
    await mette.getByRole("combobox", { name: "Organizator *" }).fill(GROUP);
    await mette.getByRole("option", { name: new RegExp(GROUP) }).click();
    const nextWeek = new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().slice(0, 10);
    await mette.getByRole("textbox", { name: "Data *" }).fill(nextWeek);
    await mette.getByRole("textbox", { name: "Od *" }).fill("17:00");
    await mette.getByRole("textbox", { name: "Nazwa miejsca" }).fill("Świetlica przy Lipowej");
    await expect(mette.getByLabel("Adres", { exact: true })).toHaveCount(0);
    await mette.getByRole("button", { name: "Utwórz wydarzenie" }).click();
    await mette.waitForURL(/\/begivenheder\/\d+/);
    eventPath = new URL(mette.url()).pathname;
    await expect(mette.getByRole("heading", { name: EVENT })).toBeVisible();
  });

  test("the member sees the event and says they are coming", async () => {
    await anne.goto(eventPath);
    await expect(anne.getByRole("heading", { name: EVENT })).toBeVisible();
    await expect(anne.getByText("Świetlica przy Lipowej").first()).toBeVisible();
    await anne.getByRole("button", { name: "Zapisz się / Interesuje mnie" }).click();
    await anne.getByRole("button", { name: "Wezmę udział" }).click();
    await expect(anne.getByRole("button", { name: "Uczestnicy (1)" })).toBeVisible();
    await mette.goto(eventPath);
    await expect(mette.getByRole("button", { name: "Uczestnicy (1)" })).toBeVisible();
    await expect(mette.getByRole("main")).toContainText("Anne Larsen");
  });

  // Soft, so one run lists everything that came back. Each absence has a neighbour that must be there.
  test("nothing Danish-only is offered, and no page broke", async () => {
    await mette.goto("/begivenheder");
    await expect(mette.getByLabel("Widok listy")).toBeVisible();
    await expect.soft(mette.getByLabel("Widok mapy")).toHaveCount(0);
    await mette.goto("/grupper");
    await expect(mette.getByRole("heading", { name: "Odkrywaj grupy" })).toBeVisible();
    await expect.soft(mette.getByRole("button", { name: "Mapa", exact: true })).toHaveCount(0);
    await mette.goto("/indstillinger/konto");
    await expect(mette.getByRole("link", { name: "Prywatność" }).first()).toBeVisible();
    await expect.soft(mette.getByRole("link", { name: "Weryfikacja" })).toHaveCount(0);
    for (const path of ["/feed", "/grupper", "/begivenheder", "/indstillinger/konto"]) {
      await mette.goto(path);
      await expect(mette.getByRole("main")).toBeVisible();
      await expect.soft(mette.locator("body")).not.toContainText(/MitID|theta\.dk/);
    }
    await mette.goto("/hent-appen");
    await expect.soft(mette).toHaveURL(/\/feed/);
    // Upstream's FAQ and legal documents are about their company and their service.
    await mette.goto("/om/faq");
    await expect.soft(mette).toHaveURL(/\/om\/brugervejledning/);
    for (const path of ["/vilkaar-for-brug", "/privatlivspolitik"]) {
      await mette.goto(path);
      await expect.soft(mette.getByRole("heading", { name: "Dokument w przygotowaniu" })).toBeVisible();
    }
    expect(pageErrors).toEqual([]);
  });
});
