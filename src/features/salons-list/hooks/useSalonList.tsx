import { useState, useCallback } from 'react'

import { getSalons } from '../services/get-salons';

import type { Salon } from '../interfaces/salon.interface';

interface Props {
    initialPage?: number;
}

const useSalonList = ({ initialPage = 1 }: Props) => {
    const [loading, setLoading] = useState(false);
    const [salons, setSalons] = useState<Salon[]>([]);
    const [currentPage, setCurrentPage] = useState(initialPage);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchSalons = useCallback(async (reset: boolean = false) => {
      try {
        setLoading(true);
        setError(null);
        
        const pageToFetch = reset ? initialPage : currentPage;
        const data = await getSalons(pageToFetch);
        
        if (data.length === 0) {
          setHasMore(false);
          return;
        }

        setSalons(prevSalons => reset ? data : [...prevSalons, ...data]);
        
        if (!reset) {
          setCurrentPage(prevPage => prevPage + 1);
        }
      } catch (error) {
        console.error('Error fetching salons:', error);
        setError(error instanceof Error ? error : new Error('Error desconocido'));
      } finally {
        setLoading(false);
      }
    }, [currentPage, initialPage, salons.length]);

  return {
    loading, 
    salons, 
    hasMore, 
    error,
    
    fetchSalons, 
  };
}

export default useSalonList