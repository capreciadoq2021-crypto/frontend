import { http } from "./http";
export type Vehicle = {
    id: number;
    placa: string;
    marca: string;
    modelo: string;
    tipoVehiculo: string;
    año: string;
    color: string;
};

export type CreateVehicleDto = {
    placa: string;
    marca: string;
    modelo: string;
    tipoVehiculo: string;
    año: string;
    color: string;
};

export type UpdateVehicleDto = Partial<CreateVehicleDto>;
export const vehicleApi = { 
    list: () => http<Vehicle[]>("/vehicle"), 
    create: (dto: CreateVehicleDto) => 
        http<Vehicle>("/vehicle", { method: "POST", body: JSON.stringify(dto) }), 
    update: (id: number, dto: UpdateVehicleDto) => 
        http<Vehicle>(`/vehicle/${id}`, { method: "PATCH", body: JSON.stringify(dto) 
}), 
    remove: (id: number) => http<void>(`/vehicle/${id}`, { method: "DELETE" }), 
};