import { mountStoreDevtool } from "simple-zustand-devtools";
import { create } from "zustand";

interface IChatModalStore {
  isOpened: boolean;

  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
  onSetIsOpened: (isOpened: boolean) => void;
}

export const useChatModalStore = create<IChatModalStore>((set) => ({
  isOpened: false,

  onOpen: () => set({ isOpened: true }),
  onClose: () => set({ isOpened: false }),
  onToggle: () => set((state) => ({ isOpened: !state.isOpened })),
  onSetIsOpened: (isOpened: boolean) => set({ isOpened }),
}));

export const chatModalStoreActions = {
  onOpen: useChatModalStore.getState().onOpen,
  onClose: useChatModalStore.getState().onClose,
  onToggle: useChatModalStore.getState().onToggle,
  onSetIsOpened: useChatModalStore.getState().onSetIsOpened,
};

if (import.meta.env.DEV) {
  mountStoreDevtool("ChatModalStore", useChatModalStore);
}
