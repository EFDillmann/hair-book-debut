import { Salon } from "../interfaces/salon.interface";

export const getSalons = async (page: number = 1, limit: number = 10): Promise<Salon[]> => {
    try {
        const response = await fetch(`/api/salons?page=${page}&limit=${limit}`);
      
        if (!response.ok) {
          throw new Error('Failed to fetch salons');
        }
      
        const data = await response.json();
        
        if (!data || !Array.isArray(data)) {
          return [];
        }
      
        return data;
    } catch (error) {
        console.error('Error fetching salons:', error);
        throw error;
    }
};