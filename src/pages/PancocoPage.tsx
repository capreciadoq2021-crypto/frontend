import { useState } from "react";
import {
    useCreatePancoco,
    usePancoco,
    useDeletePancoco,
    useUpdatePancoco,
} from "../api/pancoco.queries";

export default function PancocoPage() {
    const {
        data = [],
        isLoading,
        isError,
        error,
        refetch,
    } = usePancoco();

    const createMut = useCreatePancoco();
    const deleteMut = useDeletePancoco();
    const updateMut = useUpdatePancoco();

    const [type, setType] = useState("");
    const [code, setCode] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);

    // Valores originales
    const [originalType, setOriginalType] = useState("");
    const [originalCode, setOriginalCode] = useState("");

    // Detectar cambios
    const hasChanges =
        type.trim() !== originalType.trim() ||
        code.trim() !== originalCode.trim();

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();

        try {
            if (editingId !== null) {
                await updateMut.mutateAsync({
                    id: editingId,
                    dto: {
                        type,
                        code,
                    },
                });

                setEditingId(null);

                setOriginalType("");
                setOriginalCode("");
            } else {
                await createMut.mutateAsync({
                    type,
                    code,
                });
            }

            setType("");
            setCode("");
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">

            {/* HEADER */}
            <header className="border-b bg-white shadow-sm">
                <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-slate-800">
                        Pancoco
                    </h1>

                    <button
                        type="button"
                        className="rounded-xl border border-slate-300 bg-white px-4 py-2 hover:bg-slate-100 transition"
                        onClick={() => refetch()}
                    >
                        Refrescar
                    </button>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">

                {/* FORMULARIO */}
                <form
                    onSubmit={onSubmit}
                    className="rounded-2xl border bg-white p-6 shadow-sm space-y-5"
                >

                    <div>
                        <h2 className="text-lg font-semibold text-slate-800">
                            {editingId !== null
                                ? "Editar Pancoco"
                                : "Crear Pancoco"}
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            {editingId !== null
                                ? "Actualiza la información del Pancoco."
                                : "Registra un nuevo Pancoco."}
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">

                        {/* TIPO */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-slate-700">
                                Nombre
                            </label>

                            <input
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-400"
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                placeholder="Ej: Pan de coco"
                                required
                            />
                        </div>

                        {/* CÓDIGO */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-slate-700">
                                Código
                            </label>

                            <input
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-400"
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                placeholder="Ej: PAN001"
                                required
                            />
                        </div>
                    </div>

                    {/* BOTONES */}
                    <div className="flex gap-3">

                        {/* PRINCIPAL */}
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

                                    setType("");
                                    setCode("");

                                    setOriginalType("");
                                    setOriginalCode("");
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
                                Cargando Pancoco...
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

                                    <th className="p-4 font-semibold text-slate-700">
                                        Código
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
                                            {c.type}
                                        </td>

                                        <td className="p-4 text-slate-700">
                                            {c.code}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex gap-2">

                                                {/* EDITAR */}
                                                <button
                                                    type="button"
                                                    className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-blue-700 hover:bg-blue-100 transition"
                                                    onClick={() => {
                                                        setEditingId(c.id);

                                                        setType(c.type);
                                                        setCode(c.code);

                                                        setOriginalType(c.type);
                                                        setOriginalCode(c.code);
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
                                                            "¿Seguro que deseas borrar este Pancoco?"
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
                                                colSpan={3}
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