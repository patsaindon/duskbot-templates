// Valide les templates avec le lecteur de format de DuskBot (clone désigné par DUSKBOT_DIR).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

/** Mots de passe et NIP écrits en clair, que le détecteur de DuskBot ne vise pas. Détection partielle. */
const PASSWORD = /(mot de passe|password|mdp)\s*[:=]\s*\S+|\bnip\b\s*[:=]?\s*\d{4,}/i;

async function duskbot(): Promise<any> {
  const dir = resolve(process.env.DUSKBOT_DIR ?? ".duskbot");
  return import(pathToFileURL(join(dir, "shared", "package-format.ts")).href);
}

/** Règles propres au dépôt, appliquées au JSON brut (avant la normalisation de DuskBot). */
function repoRules(path: string, raw: any): string[] {
  const errors: string[] = [];
  const pkg = raw?.package ?? {};
  const slug = basename(dirname(path));
  if (basename(path) !== `${slug}.dusk.json` || pkg.id !== slug) errors.push(`slug : dossier, fichier et package.id doivent valoir « ${slug} »`);
  if (raw?.version !== 2) errors.push("version : doit être 2");
  const agents: any[] = Array.isArray(pkg.agents) ? pkg.agents : [];
  if (agents.length !== 1) errors.push("un seul bot par fichier");
  if (pkg.team?.leader !== undefined) errors.push("team.leader : interdit (le bot pourrait devenir Chief of Staff)");
  if (agents.some((agent) => agent?.approval !== "ask")) errors.push("approval : doit être « ask »");
  if (pkg.connections !== undefined || agents.some((agent) => agent?.connections !== undefined)) errors.push("connections : interdit");
  if (pkg.presets !== undefined || agents.some((agent) => agent?.seed !== undefined)) errors.push("seed et presets : interdits");
  const routines: any[] = Array.isArray(pkg.routines) ? pkg.routines : [];
  if (routines.some((routine) => routine?.enabledAfterInstall !== false)) errors.push("enabledAfterInstall : doit être false");
  return errors;
}

export async function validateFile(path: string): Promise<string[]> {
  const { parsePackageDocument, packageSecretFindings } = await duskbot();
  const { redactSecretsInText } = await import(pathToFileURL(join(resolve(process.env.DUSKBOT_DIR ?? ".duskbot"), "shared", "redact.ts")).href);
  let raw: unknown;
  let text = "";
  try {
    text = readFileSync(path, "utf8");
    raw = JSON.parse(text);
  } catch {
    // Le message de JSON.parse cite le contenu : on ne le répète pas.
    return [`${path} : JSON illisible ou fichier absent`];
  }
  const errors = repoRules(path, raw);
  // Le texte brut couvre aussi les champs inconnus et les clés en double, que le lecteur retire.
  if (redactSecretsInText(text) !== text || PASSWORD.test(text)) errors.push("secret possible dans le fichier");
  try {
    const document = parsePackageDocument(raw, { trust: "file" });
    for (const part of packageSecretFindings(document)) errors.push(`secret possible dans : ${part}`);
  } catch (error) {
    errors.push(`format DuskBot : ${(error as Error).message}`);
  }
  return errors.map((message) => {
    const safe = redactSecretsInText(message);
    return `${path} : ${safe === message ? message : "secret possible (message masqué)"}`;
  });
}

export async function validateAll(root: string): Promise<string[]> {
  const base = join(root, "templates");
  const folders = existsSync(base) ? readdirSync(base, { withFileTypes: true }).filter((entry) => entry.isDirectory()) : [];
  if (!folders.length) return [`${base} : aucun template trouvé`];
  const errors: string[] = [];
  for (const folder of folders) {
    const dir = join(base, folder.name);
    const files = readdirSync(dir).filter((name) => name.endsWith(".dusk.json"));
    if (!files.length) errors.push(`${dir} : fichier .dusk.json manquant`);
    for (const file of files) errors.push(...(await validateFile(join(dir, file))));
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const errors = await validateAll(process.cwd());
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
  }
  console.log("Tous les templates sont valides.");
}
