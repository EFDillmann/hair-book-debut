import { useMemo, useState, useEffect } from "react";

import { useBookingSalonStore } from "../store/booking-salon.store";
import { useUserStore } from "@/features/common/store/user.store";

import { ToastContainer, toast } from 'react-toastify';

import type { Service } from "@/features/salons-list/interfaces/salon.interface"; 

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const serviceNames: Record<string, string> = {
    cut: "Corte",
    wash: "Lavado",
    color: "Coloración",
    beard: "Arreglo de Barba",
};

const BookingModal = ({ isOpen, onClose }: Props) => {
    const { credits, setNewCreditsValue } = useUserStore();
    const { salon } = useBookingSalonStore();
    const [selectedServices, setSelectedServices] = useState<Service[]>([]);

    const totalPrice = useMemo(() => {
        return selectedServices.reduce((total, service) => total + service.price, 0);
    }, [selectedServices]);

    useEffect(() => {
        if (isOpen) {
        setSelectedServices([]);
        }
    }, [isOpen, salon]);

    const handleServiceChange = (service: Service, isChecked: boolean) => {
        if (isChecked) {
        setSelectedServices(prev => [...prev, service]);
        } else {
        setSelectedServices(prev => prev.filter(s => s.type !== service.type));
        }
    };

    const handleConfirmBooking = () => {
        if (selectedServices.length === 0) {
            toast("Por favor, seleccioná al menos un servicio.");
            return;
        }
        if (totalPrice > credits) {
            toast("No tenés suficientes créditos para realizar la reserva.");
            return;
        }

        setNewCreditsValue(credits - totalPrice);

        toast(`Reserva en ${salon?.name} confirmada!`);

        setSelectedServices([]);

        setTimeout(() => {
            onClose();
        }, 3000);
    };

    if (!isOpen || !salon) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">Reservar en {salon.name}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
                </div>

                <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-2 text-gray-700">Seleccioná los servicios:</h3>
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                        {salon.service.map((service) => (
                        <label key={service.type} className="flex items-center justify-between p-3 bg-gray-50 rounded-md cursor-pointer hover:bg-gray-100">
                            <div>
                            <span className="font-medium text-gray-800">{serviceNames[service.type] || service.type}</span>
                            <p className="text-sm text-gray-500">${service.price.toLocaleString('es-AR')}</p>
                            </div>
                            <input
                            type="checkbox"
                            className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            onChange={(e) => handleServiceChange(service, e.target.checked)}
                            checked={selectedServices.some(s => s.type === service.type)}
                            />
                        </label>
                        ))}
                    </div>
                </div>

                <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                         <span className="text-xl font-semibold text-gray-800">Total:</span>
                        <span className="text-2xl font-bold text-blue-600">${totalPrice.toLocaleString('es-AR')}</span>
                    </div>
                    <button
                        onClick={handleConfirmBooking}
                        disabled={selectedServices.length === 0}
                        className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        Confirmar Reserva
                    </button>
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
        </div>
    );
};

export default BookingModal;