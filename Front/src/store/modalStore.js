import { create } from "zustand";

const useModalStore = create((set) => ({
  stack: [],
  openModal: (name, props = {}) =>
    set((state) => ({
      stack: [
        ...state.stack,
        {
          name,
          props,
        },
      ],
    })),
  closeModal: () =>
    set((state) => ({
      stack: state.stack.slice(0, -1),
    })),
  closeAllModal: () =>
    set(() => ({
      stack: [],
    })),
}));
export default useModalStore;
