import { useEffect, useState } from "react";

export type HumanStatus = "checking" | "human" | "bot";

const apiBase = import.meta.env.DEV ? "http://localhost:3000" : "";

/**
 * Runs the invisible BotID check when a form page loads. Forms stay locked until it returns "human".
 * The server re-checks every submission, so this only controls the UI. It is not the security boundary.
 */
export function useHumanCheck(): HumanStatus {
  const [status, setStatus] = useState<HumanStatus>("checking");

  useEffect(() => {
    let cancelled = false;
    fetch(`${apiBase}/api/human-check`, { credentials: "include" })
      .then(async (res) => {
        const body = (await res.json().catch(() => null)) as { human?: boolean } | null;
        if (!cancelled) setStatus(res.ok && body?.human ? "human" : "bot");
      })
      .catch(() => {
        // A network hiccup isn't proof of a bot. Unlock the form; the server still verifies the submission.
        if (!cancelled) setStatus("human");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return status;
}
