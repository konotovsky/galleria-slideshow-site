import { create } from "zustand";

interface Slide {
  id: string;
  name: string;
  year: number;
  description: string;
  source: string;
  artist: {
    image: string;
    name: string;
  };
  images: {
    thumbnail: string;
    hero: {
      small: string;
      large: string;
    };
    gallery: string;
  };
}

interface GalleriaState {
  slides: Slide[];
  isFullOpen: boolean;
  isRunning: boolean;
  timerProgress: number;
  timerId: number | null;
  setIsRunning: (newState: boolean) => void;
  startTimer: (duration: number) => void;
  stopTimer: () => void;
  setIsFullOpen: (newState: boolean) => void;
  loadSlides: () => Promise<void>;
}

export const useGalleria = create<GalleriaState>((set, get) => ({
  slides: [],
  isFullOpen: false,
  isRunning: false,
  timerProgress: 0,
  timerId: null,
  setIsRunning: (newState) => set({ isRunning: newState }),
  startTimer: (duration) => {
    const interval = 1000;
    let elapsed = 0;

    const timerId = setInterval(() => {
      elapsed += interval;
      const value = Math.min((elapsed / duration) * 100, 100);
      set({ timerProgress: value });

      if (value >= 100) {
        clearInterval(timerId);
      }
    }, interval);

    set({ timerId });
  },
  stopTimer: () => {
    set((state) => {
      if (state.timerId) clearInterval(state.timerId);
      return { timerId: null, progress: 0 };
    });
  },
  setIsFullOpen: (newState) => set({ isFullOpen: newState }),
  loadSlides: async () => {
    if (get().slides.length > 0) return;
    try {
      const result = await fetch("/data.json");
      const json = await result.json();
      set({ slides: json });
    } catch (err) {
      console.error("Error loading slides:", err);
    }
  },
}));
