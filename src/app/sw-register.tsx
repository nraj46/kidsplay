"use client";

import { useEffect } from "react";

/** Registers the offline service worker on the web/PWA only.
 *  Inside the native (Capacitor) app the bundle is already on-device,
 *  so a service worker would only risk serving stale pages. */
export default function SwRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const w = window as unknown as { Capacitor?: unknown };
    if (w.Capacitor) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      /* offline support is a bonus — never break the app over it */
    });
  }, []);
  return null;
}
