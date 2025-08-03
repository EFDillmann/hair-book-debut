import { create } from 'zustand';

interface FiltersState {
  page: number;
  limit: number;
  name: string;
  service: string[];
  location: string;

  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  setName: (name: string) => void;
  addService: (service: string) => void;
  removeService: (service: string) => void;
  toggleService: (service: string) => void;
  setLocation: (location: string) => void;
  resetFilters: () => void;
}

const initialState = {
  page: 1,
  limit: 9,
  name: '',
  service: [] as string[],
  location: ''
};

export const useFiltersStore = create<FiltersState>((set) => ({
  ...initialState,

  setPage: (page) => set({ page }),
  
  setLimit: (limit) => set({ limit }),
  
  setName: (name) => set({ name }),
  
  addService: (service) => set((state) => ({
    service: state.service.includes(service) 
      ? state.service 
      : [...state.service, service]
  })),
  
  removeService: (service) => set((state) => ({
    service: state.service.filter(s => s !== service)
  })),
  
  toggleService: (service) => set((state) => ({
    service: state.service.includes(service)
      ? state.service.filter(s => s !== service)
      : [...state.service, service]
  })),
  
  setLocation: (location) => set({ location }),
  
  resetFilters: () => set({ ...initialState })
}));