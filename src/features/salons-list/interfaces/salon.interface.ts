export interface Service {
    type: "cut" | "wash" | "color" | "beard"
    price: number
}

export interface UbicationSalon {
    state: string
    city: string
    hood: string
    address: string
}

export interface Salon {
    id: number;
    name: string;
    service: Service[];
    location: UbicationSalon;
}