import type { GetSalonsReturn } from "@/app/api/salons/route";

interface FetchSalonsParams {
  page?: number;
  limit?: number;
  name?: string;
  location?: string;
  service?: string[];
}

export const getSalons = async ({
  page = 1,
  limit = 10,
  name = '',
  location = '',
  service = []
}: FetchSalonsParams = {}): Promise<GetSalonsReturn> => {
    try {
        let url = `/api/salons?page=${page}&limit=${limit}`;
        
        if (name) url += `&name=${encodeURIComponent(name)}`;
        if (location) url += `&location=${encodeURIComponent(location)}`;
        if (service && service.length > 0) {
            service.forEach(s => {
                url += `&service=${encodeURIComponent(s)}`;
            });
        }
        
        const response = await fetch(url);
      
        if (!response.ok) {
          throw new Error('Failed to fetch salons');
        }
      
        const data: GetSalonsReturn = await response.json();
        
        if (!data || !Array.isArray(data.salons)) {
          return {
            salons: [],
            total: 0,
            totalPages: 0
          };
        }
      
        return {
          salons: data.salons,
          total: data.total,
          totalPages: data.totalPages
        };
    } catch (error) {
        console.error('Error fetching salons:', error);
        throw error;
    }
};