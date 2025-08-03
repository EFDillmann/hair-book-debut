import { create } from "zustand";

interface UserState {
    name: string;
    credits: number

    setNewCreditsValue: (newValue: number) => void;
}

export const useUserStore = create<UserState>((set) => ({
    name: 'Enzo Dillmann',
    credits: 200,

    setNewCreditsValue: (newValue: number) => set({ credits: newValue }),
}));
