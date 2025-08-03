import { useState, useEffect } from 'react'

import { useFiltersStore } from '../store/filters.store';
import { getSalons } from '../services/get-salons';

import type { Salon } from '../interfaces/salon.interface';

const useSalonList = () => {
    const {page, limit, name, location, service} = useFiltersStore();

    const [salons, setSalons] = useState<Salon[]>([]);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchSalons =  async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await getSalons({
          page,
          limit,
          name,
          location,
          service
        });  

        setSalons(data.salons);
        setHasMore(data.totalPages > page);
      } catch (error) {
        console.error('Error fetching salons:', error);
        setError(error instanceof Error ? error : new Error('Error desconocido'));
      } finally {
        setLoading(false);
      }
    };

    useEffect(()=> {
      fetchSalons();
    },[page, limit, name, location, service]);

  return {
    loading, 
    salons, 
    hasMore, 
    error
  };
}

export default useSalonList