import { createContext, useContext, ReactNode } from 'react';

import type { Salon, Service, UbicationSalon } from '@/features/salons-list/interfaces/salon.interface';

type SalonCardContextType = {
  name: string;
  description: string;
  services: Service[];
  location: UbicationSalon;
  handleClick: () => void;
} | null;

const SalonCardContext = createContext<SalonCardContextType>(null);

export const useSalonCard = () => {
  const context = useContext(SalonCardContext);
  if (!context) {
    throw new Error('useSalonCard must be used within a SalonCardProvider');
  }
  return context;
};

type SalonCardProviderProps = {
  children: ReactNode;
  salon: Salon;
  handleClick: () => void;
};

export const SalonCardProvider = ({ children, salon, handleClick }: SalonCardProviderProps) => {
  const value = {
    name: salon.name,
    description: salon.description,
    services: salon.service,
    location: salon.location,
    handleClick
  };

  return (
    <SalonCardContext.Provider value={value}>
      {children}
    </SalonCardContext.Provider>
  );
};