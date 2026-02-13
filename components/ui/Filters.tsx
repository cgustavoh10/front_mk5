"use client";

import { Sucursal, CodigoEstado } from "@/lib/types";

interface FiltersProps {
  sucursales: Sucursal[];
  estado: CodigoEstado | "";
  sucursal: string;
  onEstadoChange: (estado: CodigoEstado | "") => void;
  onSucursalChange: (sucursalId: string) => void;
}

const estados: CodigoEstado[] = ["generado", "enviado", "entregado", "canjeado", "expirado"];

export function Filters({ sucursales, estado, sucursal, onEstadoChange, onSucursalChange }: FiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={estado}
        onChange={(e) => onEstadoChange(e.target.value as CodigoEstado | "")}
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        <option value="">Todos los estados</option>
        {estados.map((e) => (
          <option key={e} value={e}>
            {e.charAt(0).toUpperCase() + e.slice(1)}
          </option>
        ))}
      </select>
      <select
        value={sucursal}
        onChange={(e) => onSucursalChange(e.target.value)}
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        <option value="">Todas las sucursales</option>
        {sucursales.map((s) => (
          <option key={s.id} value={s.id}>
            {s.nombre}
          </option>
        ))}
      </select>
    </div>
  );
}
