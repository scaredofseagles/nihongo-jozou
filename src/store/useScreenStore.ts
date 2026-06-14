import { create } from "zustand";
import type { Screen } from "../data/mock";

interface ScreenState {
	active: Screen;
	navigate: (screen: Screen) => void;
}

// Client-side UI state: which screen is currently shown.
// (Server data lives in React Query, not here.)
export const useScreenStore = create<ScreenState>(set => ({
	active: "dashboard",
	navigate: screen => set({ active: screen }),
}));
