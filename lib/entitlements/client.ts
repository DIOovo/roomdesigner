import type { UserEntitlements } from "./types";
import { readApiResponse } from "../http/client-response";

let inFlight: Promise<UserEntitlements> | undefined;

export function loadEntitlements() {
  if (inFlight) return inFlight;

  // Share only a pending read. A later navigation or payment refresh needs a fresh balance.
  inFlight = fetch("/api/entitlements", { cache: "no-store" })
    .then((response) => readApiResponse<UserEntitlements>(response, "Credits could not be loaded."))
    .finally(() => {
      inFlight = undefined;
    });
  return inFlight;
}
