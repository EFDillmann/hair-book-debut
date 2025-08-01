export const serviceTranslations: Record<string, string> = {
  'cut': 'Corte',
  'wash': 'Lavado',
  'color': 'Coloración',
  'beard': 'Barba'
};

export const getServiceTranslation = (serviceType: string): string => {
  return serviceTranslations[serviceType] || serviceType;
};