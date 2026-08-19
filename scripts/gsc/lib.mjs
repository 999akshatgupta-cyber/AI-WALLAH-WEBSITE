import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { google } from "googleapis";
import dotenv from "dotenv";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "../..");
const TOKEN_PATH = resolve(ROOT, ".gsc-token.json");

dotenv.config({ path: resolve(ROOT, ".env") });

export const SCOPES = [
  "https://www.googleapis.com/auth/webmasters", // read + submit sitemaps
];

export function getEnv() {
  const clientId = process.env.GSC_CLIENT_ID;
  const clientSecret = process.env.GSC_CLIENT_SECRET;
  const redirectUri = process.env.GSC_REDIRECT_URI || "http://127.0.0.1:4177/oauth2callback";
  const siteUrl = process.env.GSC_SITE_URL || "https://aiwallah.in/";

  if (!clientId || !clientSecret) {
    throw new Error("Missing GSC_CLIENT_ID / GSC_CLIENT_SECRET in .env");
  }

  return { clientId, clientSecret, redirectUri, siteUrl };
}

export function createOAuthClient() {
  const { clientId, clientSecret, redirectUri } = getEnv();
  return new google.auth.OAuth2(clientId, clientSecret, redirectUri);
}

export function loadSavedTokens() {
  if (!existsSync(TOKEN_PATH)) return null;
  return JSON.parse(readFileSync(TOKEN_PATH, "utf8"));
}

export function saveTokens(tokens) {
  writeFileSync(TOKEN_PATH, JSON.stringify(tokens, null, 2) + "\n", "utf8");
  return TOKEN_PATH;
}

export async function getAuthedClient() {
  const oauth2 = createOAuthClient();
  const tokens = loadSavedTokens();
  if (!tokens?.refresh_token && !tokens?.access_token) {
    throw new Error(
      "Not authenticated yet. Run: npm run gsc:auth\n" +
        "Then open the printed URL, approve access, and wait for the local callback.",
    );
  }
  oauth2.setCredentials(tokens);
  oauth2.on("tokens", (fresh) => {
    const merged = { ...loadSavedTokens(), ...fresh };
    saveTokens(merged);
  });
  return oauth2;
}

export async function getSearchConsole() {
  const auth = await getAuthedClient();
  return google.searchconsole({ version: "v1", auth });
}

export async function getWebmasters() {
  const auth = await getAuthedClient();
  // searchanalytics + sitemaps live on webmasters API surface in googleapis
  return google.webmasters({ version: "v3", auth });
}

export { TOKEN_PATH, ROOT };
