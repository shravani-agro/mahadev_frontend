/** Fires non-blocking download click telemetry through our Next.js `/api/track-download` route. */
export function trackMahadevDownload(source = "website"): void {
  try {
    const url = "/api/track-download";
    const payload = JSON.stringify({
      brand: "mahadev",
      source,
      platform: "android",
    });
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon(url, new Blob([payload], { type: "application/json" }));
    } else if (typeof fetch === "function") {
      void fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Non-blocking download telemetry
  }
}
