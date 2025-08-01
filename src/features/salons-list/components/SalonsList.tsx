'use client'
import { useEffect, useRef, useCallback } from 'react'

import SalonCard from '@/features/common/components/SalonCard'

import useSalonList from '../hooks/useSalonList'

const SalonsList = () => {
    const { salons, loading, fetchSalons, hasMore, error } = useSalonList({});
    
    const observer = useRef<IntersectionObserver | null>(null);
    const lastSalonElementRef = useRef<HTMLLIElement | null>(null);

    const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
        const [entry] = entries;
        if (entry.isIntersecting && hasMore && !loading) {
            fetchSalons();
        }
    }, [fetchSalons, hasMore, loading]);

    const lastSalonRef = useCallback((node: HTMLLIElement) => {
        if (loading) return;

        if (observer.current) {
            observer.current.disconnect();
        }
        
        observer.current = new IntersectionObserver(handleObserver, {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        });

        if (node) {
            lastSalonElementRef.current = node;
            observer.current.observe(node);
        }
    }, [loading, handleObserver]);

    useEffect(() => {
        fetchSalons();
    
        return () => {
            if (observer.current) {
                observer.current.disconnect();
            }
        };
    }, []);

    return (
        <div className="min-h-screen">
            {error && (
                <div className="text-red-500 text-center mb-4">
                    Error: {error.message}
                </div>
            )}
            
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {salons.map((salon, index) => {
                    const isLastElement = index === salons.length - 1;
                    
                    return (
                        <li 
                            key={`${salon.id}-${index}`} 
                            ref={isLastElement ? lastSalonRef : undefined}
                        >
                            <SalonCard salon={salon}>
                                <SalonCard.Name />
                                <SalonCard.Description />
                                <SalonCard.Services />
                                <SalonCard.Location />
                            </SalonCard>
                        </li>
                    );
                })}
            </ul>
            
            {loading && (
                <div className="text-center py-4">
                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
                    <p className="mt-2">Cargando más salones...</p>
                </div>
            )}
            
            {!hasMore && salons.length > 0 && (
                <div className="text-center py-4 text-gray-500">
                    No hay más salones para mostrar
                </div>
            )}
        </div>
    )
}

export default SalonsList