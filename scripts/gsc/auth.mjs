/**
 * One-time Google Search Console OAuth login.
 *
 * Before running, in Google Cloud Console → Credentials → your OAuth client:
 * add Authorized redirect URI exactly:
 *   http://127.0.0.1:4177/oauth2callback
 *
 * Also enable: "Google Search Console API"
 */
import http from "node:http";
import { URL } from "node:url";
import { createOAuthClient, saveTokens, SCOPES, getEnv, TOKEN_PATH } from "./lib.mjs";

const { redirectUri } = getEnv();
const redirect = new URL(redirectUri);
const port = Number(redirect.port || 4177);
const callbackPath = redirect.pathname || "/oauth2callback";

const oauth2 = createOAuthClient();
const authUrl = oauth2.generateAuthUrl({
  access_type: "offline",
  prompt: "consent",
  scope: SCOPES,
});

console.log("\nGoogle Search Console — authorize this computer\n");
console.log("1) Confirm redirect URI in Google Cloud is exactly:");
console.log(`   ${redirectUri}`);
console.log('2) Confirm "Google Search Console API" is enabled for the project.');
console.log("3) Open this URL in your browser and approve with the Google account");
console.log("   that owns Search Console for aiwallah.in:\n");
console.log(authUrl);
console.log("\nWaiting for Google to redirect back to this machine...\n");

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://127.0.0.1:${port}`);
    if (url.pathname !== callbackPath) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    const err = url.searchParams.get("error");
    if (err) {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end(`Auth error: ${err}`);
      console.error("Auth error:", err);
      server.close();
      process.exit(1);
    }

    const code = url.searchParams.get("code");
    if (!code) {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end("Missing code");
      return;
    }

    const { tokens } = await oauth2.getToken(code);
    saveTokens(tokens);

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      "<h1>AI WALLAH — Search Console connected</h1><p>You can close this tab and return to the terminal.</p>",
    );

    console.log(`Saved tokens → ${TOKEN_PATH}`);
    console.log("Next: npm run gsc:status");
    server.close();
    process.exit(0);
  } catch (e) {
    console.error(e);
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end(String(e?.message || e));
    server.close();
    process.exit(1);
  }
});

server.listen(port, "127.0.0.1");
