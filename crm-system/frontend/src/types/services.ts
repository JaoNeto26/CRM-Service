export type ServiceDetail = {
    id: string;
    name: string;
    price: string;
    duration: number;
    active: boolean;
};

export type CreateServiceData = Omit<ServiceDetail, 'id'>;