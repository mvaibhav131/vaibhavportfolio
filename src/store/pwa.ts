import { create } from "zustand";

type PwaStatus = "idle" | "offline-ready" | "update-ready";

interface PwaState {
  status: PwaStatus;
  /** Activates the waiting service worker and reloads the page. */
  applyUpdate?: () => void;
  setOfflineReady: () => void;
  setUpdateReady: (applyUpdate: () => void) => void;
  dismiss: () => void;
}

export const usePwaStore = create<PwaState>()((set) => ({
  status: "idle",
  setOfflineReady: () => set({ status: "offline-ready" }),
  setUpdateReady: (applyUpdate) => set({ status: "update-ready", applyUpdate }),
  dismiss: () => set({ status: "idle" }),
}));
