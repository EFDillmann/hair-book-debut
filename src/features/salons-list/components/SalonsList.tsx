'use client'
import { useState } from 'react'

import SalonCard from '@/features/common/components/SalonCard'
import ListFilter from './ListFilter'

import useSalonList from '../hooks/useSalonList'
import { useFiltersStore } from '../store/filters.store'
import { useBookingSalonStore } from '@/features/booking/store/booking-salon.store'

import type { Salon } from '../interfaces/salon.interface'
import BookingModal from '@/features/booking/components/BookingModal'

const SalonsList = () => {
    const { page, setPage } = useFiltersStore();
    const { salons, loading, hasMore, error } = useSalonList();

    const [isOpenModal, setIsOpenModal] = useState(false);

    const { setSalon } = useBookingSalonStore();

    const prevPage = () => {
        if (page > 1) {
            setPage(page - 1)
        }
    }

    const nextPage = () => {
        if (hasMore) {
            setPage(page + 1)
        }
    }

    const handleClick = (salon: Salon) => {
        setSalon(salon);
        setIsOpenModal(true);
    }

    const handleCloseModal = () => {
        setIsOpenModal(false);
    }

    return (
        <div className="min-h-screen p-4">
            <ListFilter />
            
            {error && (
                <div className="text-red-500 text-center mb-4">
                    Error: {error.message}
                </div>
            )}
            
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {salons.map((salon, index) => {
                    return (
                        <li 
                            key={`${salon.id}-${index}`} 
                        >
                            <SalonCard salon={salon} handleClick={()=> handleClick(salon)}>
                                <SalonCard.Name />
                                <SalonCard.Description />
                                <SalonCard.Services />
                                <SalonCard.Location />
                                <SalonCard.Button />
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

            <div className="flex justify-center items-center gap-x-2 mt-4">
                <button onClick={prevPage} disabled={page <= 1} className='px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed'>Anterior</button> 
                <span>{page}</span> 
                <button onClick={nextPage} disabled={!hasMore} className='px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed'>Siguiente</button>
            </div>

            <BookingModal isOpen={isOpenModal} onClose={handleCloseModal} />
        </div>
    )
}

export default SalonsList