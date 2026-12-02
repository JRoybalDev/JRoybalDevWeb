import type { Context, Next } from "hono";
import { checkBotId } from "botid/server";

/**
 * Invisible human verification with Vercel BotID.
 *
 * The browser runs a silent challenge (see src/frontend/botid.ts) and attaches the result to requests for the
 * routes listed there. Here the server asks Vercel for the verdict. Every route guarded by `requireHuman`
 * MUST also be listed in the client `protect` list, or real visitors will be classified as bots.
 *
 * Outside production (local `bun run dev`) BotID always answers "human".
 */
export async function isHumanRequest(): Promise<boolean> {
  try {
    const { isBot } = await checkBotId();
    return !isBot;
  } catch (error) {
    // Fail closed: if the verdict can't be obtained, don't let the submission through.
    console.error("[botid] verification failed:", error);
    return false;
  }
}

/** Hono middleware: rejects the request with 403 unless BotID says the caller is a human. */
export async function requireHuman(c: Context, next: Next) {
  if (!(await isHumanRequest())) {
    return c.json({ error: "We couldn't verify that you're human. Please refresh the page and try again." }, 403);
  }
  await next();
}
