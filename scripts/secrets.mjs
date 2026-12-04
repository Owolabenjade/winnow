// Reads and appends ~/.winnow/secrets.env, which lives outside the repo and is never printed.
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export const SECRETS_DIR = join(homedir(), ".winnow");
const FILE = join(SECRETS_DIR, "secrets.env");

export function secret(name) {
  const text = existsSync(FILE) ? readFileSync(FILE, "utf8") : "";
  return text.match(new RegExp(`^${name}=(.+)$`, "m"))?.[1].trim();
}

export function saveSecret(name, value) {
  if (secret(name)) throw new Error(`${name} is already saved; refusing to overwrite it`);
  mkdirSync(SECRETS_DIR, { recursive: true });
  appendFileSync(FILE, `${name}=${value}\n`, { mode: 0o600 });
  return value;
}
