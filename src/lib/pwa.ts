import { registerSW } from "virtual:pwa-register";
import { isLowData } from "@/lib/network";
import { usePwaStore } from "@/store/pwa";

/**
 * Registers the service worker (production only). Updates wait for the visitor's go-ahead.
 * Skipped on data-saver connections, where precaching the whole site in the background would cost data.
 */
export function initServiceWorker(): void {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator) || isLowData()) return;

  const updateServiceWorker = registerSW({
    onNeedRefresh() {
      usePwaStore.getState().setUpdateReady(() => void updateServiceWorker(true));
    },
    onOfflineReady() {
      usePwaStore.getState().setOfflineReady();
    },
  });
}
