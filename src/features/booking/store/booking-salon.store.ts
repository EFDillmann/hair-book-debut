import { create } from "zustand";

import type { Salon } from "@/features/salons-list/interfaces/salon.interface";

interface BookingSalonState {
    salon: Salon;

    setSalon: (salon: Salon) => void;
}

export const useBookingSalonStore = create<BookingSalonState>((set) => ({
    salon: {
        id: 0,
        name: '',
        description: '',
        service: [{type: 'cut', price: 0}],
        location: {
            address: '',
            city: '',
            state: '',
            hood: '',
        },
    },
    setSalon: (salon: Salon) => set({ salon }),
}));
