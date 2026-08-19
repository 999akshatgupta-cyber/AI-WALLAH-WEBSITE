/**
 * Google Ads OAuth (for Keyword Planner API).
 * Requires redirect URI on the OAuth client:
 *   http://127.0.0.1:4178/oauth2callback
 */
import http from "node:http";
import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { google } from "googleapis";
import dotenv from "dotenv";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
dotenv.config({ path: resolve(ROOT, ".env") });

const clientId = process.env.GOOGLE_ADS_CLIENT_ID;
const clientSecret = process.env.GOOGLE_ADS_CLIENT_SECRET;
const redirectUri = process.env.GOOGLE_ADS_REDIRECT_URI || "http://127.0.0.1:4178/oauth2callback";
const tokenPath = resolve(ROOT, ".gads-token.json");

if (!clientId || !clientSecret) {
  console.error("Missing GOOGLE_ADS_CLIENT_ID / GOOGLE_ADS_CLIENT_SECRET in .env");
  process.exit(1);
}

const oauth2 = new google.auth.OAuth2(clientId, clientSecret, redirectUri);
const authUrl = oauth2.generateAuthUrl({
  access_type: "offline",
  prompt: "consent",
  scope: ["https://www.googleapis.com/auth/adwords"],
});

const redirect = new URL(redirectUri);
const port = Number(redirect.port || 4178);

console.log("\nGoogle Ads — authorize Keyword Planner access\n");
console.log("Redirect URI must be exactly:", redirectUri);
console.log("Open this URL:\n");
console.log(authUrl);
console.log("\nWaiting...\n");

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://127.0.0.1:${port}`);
    if (url.pathname !== redirect.pathname) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const err = url.searchParams.get("error");
    if (err) {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end(err);
      console.error(err);
      process.exit(1);
    }
    const code = url.searchParams.get("code");
    const { tokens } = await oauth2.getToken(code);
    writeFileSync(tokenPath, JSON.stringify(tokens, null, 2) + "\n");
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Google Ads connected</h1><p>Return to Cursor.</p>");
    console.log("Saved", tokenPath);
    console.log("Still required for Keyword Planner API:");
    console.log("  GOOGLE_ADS_DEVELOPER_TOKEN=...");
    console.log("  GOOGLE_ADS_CUSTOMER_ID=1234567890  (digits only)");
    server.close();
    process.exit(0);
  } catch (e) {
    console.error(e);
    res.writeHead(500);
    res.end(String(e.message || e));
    process.exit(1);
  }
});

server.listen(port, "127.0.0.1");
