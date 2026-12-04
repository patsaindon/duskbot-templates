import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { validateAll, validateFile } from "./validate.ts";

const base = (slug = "demo") => ({
  format: "openmaus.package",
  version: 2,
  package: {
    id: slug, release: "1.0.0", name: "Démo", tagline: "Un bot de démonstration.", summary: "Démo.",
    category: "Maison", author: { name: "Patrick" }, license: "Private", outcomes: ["Une démo."], setupMinutes: 5, requirements: { apps: [], capabilities: [] },
    team: { name: "Démo" },
    agents: [{ key: "bot", name: "Démo", appearance: { color: "green" }, soul: "Réponds en français.\n", approval: "ask" }],
    routines: [{ key: "hebdo", name: "Hebdo", agent: "bot", prompt: "Fais le point.", runOn: "maus",
      schedule: { type: "daily", time: "08:00", weekdays: [1] }, durationMinutes: 30, enabledAfterInstall: false }],
  } as Record<string, any>,
});

function write(root: string, slug: string, body: unknown): string {
  const dir = join(root, "templates", slug);
  mkdirSync(dir, { recursive: true });
  const path = join(dir, `${slug}.dusk.json`);
  writeFileSync(path, typeof body === "string" ? body : JSON.stringify(body));
  return path;
}
const root = () => mkdtempSync(join(tmpdir(), "tpl-"));

test("valid file returns []", async () => {
  assert.deepEqual(await validateFile(write(root(), "demo", base())), []);
});

test("bad json names file and continues", async () => {
  const r = root();
  write(r, "casse", "{ pas du json");
  write(r, "zz", base("autre"));
  const errors = (await validateAll(r)).join("\n");
  assert.match(errors, /casse\.dusk\.json/);
  assert.match(errors, /zz\.dusk\.json/);
});

test("secret fails without echoing value", async () => {
  const fake = "sk-ant-api03-" + "Ab1".repeat(30);
  const doc = base();
  doc.package.agents[0].soul = `Utilise la clé ${fake}\n`;
  const errors = (await validateFile(write(root(), "demo", doc))).join("\n");
  assert.match(errors, /secret/i);
  assert.ok(!errors.includes(fake));
});

test("empty root fails", async () => {
  assert.match((await validateAll(root())).join(), /aucun template/);
});

test("slug mismatch fails", async () => {
  assert.match((await validateFile(write(root(), "demo", base("autre")))).join(), /slug/);
});

const rules: Array<[string, (p: Record<string, any>) => void, RegExp]> = [
  ["enabled routine", (p) => { p.routines[0].enabledAfterInstall = true; }, /enabledAfterInstall/],
  ["connections", (p) => { p.connections = []; }, /connections/],
  ["seed", (p) => { p.agents[0].seed = { memory: { "MEMORY.md": "x" } }; }, /seed/],
  ["two agents", (p) => { p.agents.push({ ...p.agents[0], key: "deux", name: "Deux" }); }, /un seul bot/],
  ["approval auto", (p) => { p.agents[0].approval = "auto"; }, /approval/],
];
for (const [name, change, expected] of rules) {
  test(`${name} fails`, async () => {
    const doc = base();
    change(doc.package);
    assert.match((await validateFile(write(root(), "demo", doc))).join(), expected);
  });
}

const key = "sk-ant-api03-" + "ab1".repeat(14);
const hidden: Array<[string, (p: Record<string, any>) => void]> = [
  ["secret in unknown field", (p) => { p.agents[0].apiKey = key; }],
  ["secret echoed by parser error", (p) => { p.routines[0].agent = key; }],
  ["secret used as agent key", (p) => { p.agents[0].key = key; p.agents[0].soul = `clé ${key}`; p.routines[0].agent = key; }],
  ["french password assignment", (p) => { p.agents[0].soul = "Mot de passe : Hunter2!xyz"; }],
  ["password assignment", (p) => { p.agents[0].soul = "password=Hunter2!xyz"; }],
  ["pin", (p) => { p.agents[0].soul = "NIP 4821"; }],
];
for (const [name, change] of hidden) {
  test(`${name} fails without echo`, async () => {
    const doc = base();
    change(doc.package);
    const errors = (await validateFile(write(root(), "demo", doc))).join("\n");
    assert.match(errors, /secret/i);
    assert.ok(!errors.includes(key) && !errors.includes("Hunter2") && !errors.includes("4821"));
  });
}

test("team leader fails", async () => {
  const doc = base();
  (doc.package.team as any).leader = "bot";
  assert.match((await validateFile(write(root(), "demo", doc))).join(), /team\.leader/);
});
