'use client';

import { useState, useEffect } from 'react';

import { useFiltersStore } from '../store/filters.store';

const ListFilter = () => {
  const {
    name,
    service,
    location,
    setName,
    toggleService,
    setLocation,
    resetFilters
  } = useFiltersStore();

  const [inputValues, setInputValues] = useState({
    name: name,
    location: location
  });

  const availableServices = [
    { id: 'cut', label: 'Corte' },
    { id: 'wash', label: 'Lavado' },
    { id: 'color', label: 'Color' },
    { id: 'beard', label: 'Barba' }
  ];

  useEffect(() => {
    setInputValues({
      name: name,
      location: location
    });
  }, [name, location]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setName(inputValues.name);
    setLocation(inputValues.location);
  };

  const handleClearFilters = () => {
    resetFilters();
    setInputValues({
      name: '',
      location: ''
    });
  };

  const handleServiceToggle = (serviceId: string) => {
    toggleService(serviceId);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-semibold mb-4">Filtros</h2>
      
      <form onSubmit={handleFilterSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1 dark:text-white">
            Nombre del salón
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={inputValues.name}
            onChange={handleInputChange}
            placeholder="Buscar por nombre"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1 dark:text-white">
            Ubicación
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={inputValues.location}
            onChange={handleInputChange}
            placeholder="Ciudad o barrio"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <p className="block text-sm font-medium text-gray-700 mb-2 dark:text-white">Servicios</p>
          <div className="flex flex-wrap gap-2">
            {availableServices.map((serviceOption) => (
              <button
                key={serviceOption.id}
                type="button"
                onClick={() => handleServiceToggle(serviceOption.id)}
                className={`px-3 py-1 text-sm rounded-full ${service.includes(serviceOption.id) 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700'}`}
              >
                {serviceOption.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between mt-6">
          <button
            type="button"
            onClick={handleClearFilters}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Limpiar
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Aplicar Filtros
          </button>
        </div>
      </form>
    </div>
  );
};

export default ListFilter;