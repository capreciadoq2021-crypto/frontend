import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { vehicleApi, type CreateVehicleDto, type UpdateVehicleDto } from "./vehicle";

const keys = {
    all: ["vehicle"] as const,
};

export function useVehicle() {
    return useQuery({
        queryKey: keys.all,
        queryFn: vehicleApi.list,
    });
}

export function useCreateVehicle() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (dto: CreateVehicleDto) => vehicleApi.create(dto),
        onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
    });
}

export function useUpdateVehicle() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, dto }: { id: number; dto: UpdateVehicleDto }) =>
            vehicleApi.update(id, dto),
        onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
    });
}

export function useDeleteVehicle() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => vehicleApi.remove(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
    });
}