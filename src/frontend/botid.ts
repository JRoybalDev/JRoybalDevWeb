import { initBotId } from "botid/client/core";

/**
 * Invisible human verification (Vercel BotID). No CAPTCHA, nothing for the visitor to click.
 *
 * BotID attaches a silent challenge to the requests listed below. Each one is checked on the server with
 * `requireHuman` / `isHumanRequest` (src/backend/routes/botid.ts). Keep the two lists in sync: a route checked on
 * the server but missing here will treat everyone as a bot.
 */
initBotId({
  protect: [
    { path: "/api/human-check", method: "GET" }, // page-load check that unlocks the forms
    { path: "/api/intake", method: "POST" },
    { path: "/api/contact", method: "POST" },
    { path: "/api/auth/login", method: "POST" },
    { path: "/api/auth/register", method: "POST" },
  ],
});
