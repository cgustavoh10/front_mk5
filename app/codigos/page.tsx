"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { DataTable, Column } from "@/components/ui/DataTable";
import { CodigoBadge } from "@/components/ui/Badge";
import { SearchInput } from "@/components/ui/SearchInput";
import { Filters } from "@/components/ui/Filters";
import { Pagination } from "@/components/ui/Pagination";
import { Codigo, Sucursal, CodigoEstado, PaginatedResponse } from "@/lib/types";
import { getCodigos, getSucursales } from "@/lib/api";

export default function CodigosPage() {
  const router = useRouter();
  const [data, setData] = useState<PaginatedResponse<Codigo>>({ data: [], total: 0, page: 1, pageSize: 10, totalPages: 0 });
  const [sucursales, setSucursales] = useState<Sucursal[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState<CodigoEstado | "">("");
  const [sucursal, setSucursal] = useState("");
  const [page, setPage] = useState(1);

  const fetchData = useCallback(async () => {
    const result = await getCodigos({ busqueda, estado, sucursal }, page, 10);
    setData(result);
  }, [busqueda, estado, sucursal, page]);

  useEffect(() => {
    getSucursales().then(setSucursales);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    setPage(1);
  }, [busqueda, estado, sucursal]);

  const formatDate = (date: string | null) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" });
  };

  const columns: Column<Codigo>[] = [
    { key: "codigo", header: "Codigo", render: (c) => <span className="font-mono text-sm font-medium">{c.codigo}</span> },
    { key: "cliente", header: "Cliente", render: (c) => c.cliente },
    { key: "sucursal", header: "Sucursal", render: (c) => c.sucursal },
    { key: "estado", header: "Estado", render: (c) => <CodigoBadge estado={c.estado} /> },
    { key: "fechaCreacion", header: "Creacion", render: (c) => formatDate(c.fechaCreacion) },
    { key: "fechaCanjeo", header: "Canjeo", render: (c) => formatDate(c.fechaCanjeo) },
    {
      key: "descuento",
      header: "Descuento",
      render: (c) => c.tipo === "porcentaje" ? `${c.descuento}%` : `$${c.descuento}`,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-sm">
          <SearchInput
            value={busqueda}
            onChange={setBusqueda}
            placeholder="Buscar por codigo, cliente o telefono..."
          />
        </div>
        <Filters
          sucursales={sucursales}
          estado={estado}
          sucursal={sucursal}
          onEstadoChange={setEstado}
          onSucursalChange={setSucursal}
        />
      </div>

      <Card className="!p-0">
        <DataTable
          columns={columns}
          data={data.data}
          onRowClick={(c) => router.push(`/codigos/${c.id}`)}
          emptyMessage="No se encontraron codigos"
        />
        {data.totalPages > 1 && (
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            total={data.total}
            pageSize={data.pageSize}
            onPageChange={setPage}
          />
        )}
      </Card>
    </div>
  );
}
