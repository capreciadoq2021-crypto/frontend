import { useState } from "react";
import {
    useCreateDepartment,
    useDepartment,
    useDeleteDepartment,
    useUpdateDepartment,
} from "../api/departments.queries";

export default function DepartmentPage() {
    const {
        data = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useDepartment();

    const createMut = useCreateDepartment();
    const deleteMut = useDeleteDepartment();
    const updateMut = useUpdateDepartment();

    const [name, setName] = useState("");
    const [originalName, setOriginalName] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);

    const hasChanges =
        name.trim() !== originalName.trim();

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();

        try {
            if (editingId !== null) {
                await updateMut.mutateAsync({
                    id: editingId,
                    dto: {
                        name,
                    },
                });

                setEditingId(null);
                setOriginalName("");
            } else {
                await createMut.mutateAsync({
                    name,
                });
            }

            setName("");
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            <header className="border-b bg-white shadow-sm">
                <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-slate-800">
                        Departments
                    </h1>

                    <button
                        type="button"
                        className="rounded-lg border border-slate-300 bg-white px-4 py-2 hover:bg-slate-100 transition"
                        onClick={() => refetch()}
                    >
                        Refrescar
                    </button>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 py-6 space-y-6">

                {/* FORMULARIO */}
                <form
                    onSubmit={onSubmit}
                    className="rounded-2xl border bg-white p-6 shadow-sm space-y-5"
                >

                    <div>
                        <h2 className="text-lg font-semibold text-slate-800">
                            {editingId !== null
                                ? "Editar departamento"
                                : "Crear departamento"}
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            {editingId !== null
                                ? "Actualiza la información del departamento."
                                : "Registra un nuevo departamento."}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 text-slate-700">
                            Nombre
                        </label>

                        <input
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-400"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej: Ingeniería"
                            required
                        />
                    </div>

                    <div className="flex gap-3">

                        {/* BOTÓN PRINCIPAL */}
                        <button
                            type="submit"
                            className="rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
                            disabled={
                                createMut.isPending ||
                                updateMut.isPending ||
                                (editingId !== null && !hasChanges)
                            }
                        >
                            {editingId !== null
                                ? updateMut.isPending
                                    ? "Actualizando..."
                                    : "Actualizar"
                                : createMut.isPending
                                    ? "Creando..."
                                    : "Crear"}
                        </button>

                        {/* CANCELAR */}
                        {editingId !== null && (
                            <button
                                type="button"
                                className="rounded-xl border border-slate-300 px-5 py-3 hover:bg-slate-100 transition"
                                onClick={() => {
                                    setEditingId(null);
                                    setName("");
                                    setOriginalName("");
                                }}
                            >
                                Cancelar
                            </button>
                        )}
                    </div>

                    {/* ERRORES */}
                    {createMut.isError && (
                        <p className="text-sm text-red-600">
                            Error creando: {String(createMut.error)}
                        </p>
                    )}

                    {updateMut.isError && (
                        <p className="text-sm text-red-600">
                            Error actualizando: {String(updateMut.error)}
                        </p>
                    )}
                </form>

                {/* TABLA */}
                <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">

                    <div className="p-4 border-b bg-slate-50">
                        {isLoading && (
                            <p className="text-sm text-slate-600">
                                Cargando departamentos...
                            </p>
                        )}

                        {isError && (
                            <p className="text-sm text-red-600">
                                Error: {String(error)}
                            </p>
                        )}

                        {!isLoading && !isError && (
                            <p className="text-sm text-slate-600">
                                {data.length} registro(s)
                            </p>
                        )}
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-100 text-left">
                                <tr>
                                    <th className="p-4 font-semibold text-slate-700">
                                        Nombre
                                    </th>

                                    <th className="p-4 font-semibold text-slate-700 w-48">
                                        Acciones
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {data.map((c) => (
                                    <tr
                                        key={c.id}
                                        className="border-t hover:bg-slate-50 transition"
                                    >
                                        <td className="p-4 text-slate-700">
                                            {c.name}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex gap-2">

                                                {/* EDITAR */}
                                                <button
                                                    type="button"
                                                    className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-blue-700 hover:bg-blue-100 transition"
                                                    onClick={() => {
                                                        setEditingId(c.id);
                                                        setName(c.name);
                                                        setOriginalName(c.name);
                                                    }}
                                                >
                                                    Editar
                                                </button>

                                                {/* BORRAR */}
                                                <button
                                                    type="button"
                                                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-red-700 hover:bg-red-100 transition disabled:opacity-40"
                                                    disabled={deleteMut.isPending}
                                                    onClick={() => {
                                                        const ok = confirm(
                                                            "¿Seguro que deseas borrar este departamento?"
                                                        );

                                                        if (!ok) return;

                                                        deleteMut.mutate(c.id);
                                                    }}
                                                >
                                                    {deleteMut.isPending
                                                        ? "Borrando..."
                                                        : "Borrar"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {!isLoading &&
                                    !isError &&
                                    data.length === 0 && (
                                        <tr>
                                            <td
                                                className="p-8 text-center text-slate-500"
                                                colSpan={2}
                                            >
                                                No hay registros.
                                            </td>
                                        </tr>
                                    )}
                            </tbody>
                        </table>
                    </div>

                    {deleteMut.isError && (
                        <div className="p-4 border-t">
                            <p className="text-sm text-red-600">
                                Error borrando: {String(deleteMut.error)}
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}