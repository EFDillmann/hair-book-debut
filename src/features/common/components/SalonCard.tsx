import { SalonCardProvider, useSalonCard } from '../context/SalonCardContext';
import { getServiceTranslation } from '../utils/serviceDictionary';

import type { Salon } from '@/features/salons-list/interfaces/salon.interface';

const SalonCard = ({ salon, children, handleClick }: { salon: Salon; children: React.ReactNode; handleClick: () => void; }) => {
  return (
    <SalonCardProvider salon={salon} handleClick={handleClick}>
      <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02] w-full">
        {children}
      </article>
    </SalonCardProvider>
  );
};

const SalonName = () => {
  const { name } = useSalonCard();
  
  return (
      <h2 className=" px-6 pt-6 pb-2 text-2xl font-bold text-gray-900 dark:text-white truncate">{name}</h2>
  );
};

const SalonDescription = () => {
  const { description } = useSalonCard();
  
  return (
      <p className="px-6 py-2 text-gray-700 dark:text-gray-300 text-sm line-clamp-2">{description}</p>
  );
};

const SalonServices = () => {
  const { services } = useSalonCard();
  
  return (
    <div className="px-6 py-2">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Servicios</h3>
      <ul className="flex flex-wrap gap-2">
        {services.map((service, index) => (
          <li 
            key={`${service.type}-${index}`}
            className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 text-xs px-3 py-1 rounded-full flex items-center justify-between gap-2"
          >
            <span>{getServiceTranslation(service.type)}</span>
            <span className="font-semibold">${service.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Componente para mostrar la ubicación del salón
const SalonLocation = () => {
  const { location } = useSalonCard();
  
  return (
    <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 mt-2">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">Ubicación</h3>
      <div className="text-xs text-gray-600 dark:text-gray-400">
        <p>{location.address}</p>
        <p>{location.hood}, {location.city}, {location.state}</p>
      </div>
    </div>
  );
};

const SalonButton = () => {
  const { handleClick } = useSalonCard();

  return (
    <button onClick={handleClick} className='w-full bg-blue-500 text-white font-bold py-2 rounded-md'>Elegir</button>
  )
}

SalonCard.Name = SalonName;
SalonCard.Description = SalonDescription;
SalonCard.Services = SalonServices;
SalonCard.Location = SalonLocation;
SalonCard.Button = SalonButton;

export default SalonCard;