"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { DataTable, Column } from "@/components/ui/DataTable";
import { EstadoBadge, Badge } from "@/components/ui/Badge";
import { Usuario, Sucursal } from "@/lib/types";
import { getUsuarios, getSucursales } from "@/lib/api";

export default function AdminPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [sucursales, setSucursales] = useState<Sucursal[]>([]);

  useEffect(() => {
    getUsuarios().then(setUsuarios);
    getSucursales().then(setSucursales);
  }, []);

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("es-MX", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

  const rolVariant = (rol: string) => {
    if (rol === "admin") return "red" as const;
    if (rol === "supervisor") return "blue" as const;
    return "gray" as const;
  };

  const userColumns: Column<Usuario>[] = [
    { key: "nombre", header: "Nombre", render: (u) => <span className="font-medium">{u.nombre}</span> },
    { key: "email", header: "Email", render: (u) => u.email },
    { key: "rol", header: "Rol", render: (u) => <Badge variant={rolVariant(u.rol)}>{u.rol}</Badge> },
    { key: "sucursal", header: "Sucursal", render: (u) => u.sucursal },
    { key: "estado", header: "Estado", render: (u) => <EstadoBadge estado={u.estado} /> },
    { key: "ultimoAcceso", header: "Ultimo acceso", render: (u) => formatDate(u.ultimoAcceso) },
  ];

  const branchColumns: Column<Sucursal>[] = [
    { key: "nombre", header: "Nombre", render: (s) => <span className="font-medium">{s.nombre}</span> },
    { key: "direccion", header: "Direccion", render: (s) => s.direccion },
    { key: "estado", header: "Estado", render: (s) => <EstadoBadge estado={s.estado} /> },
    { key: "generados", header: "Codigos Generados", render: (s) => s.codigosGenerados },
    { key: "canjeados", header: "Canjeados", render: (s) => s.codigosCanjeados },
  ];

  return (
    <div className="space-y-6">
      <Card className="!p-0">
        <div className="flex items-center justify-between p-4 pb-0">
          <h3 className="text-base font-semibold text-gray-900">Usuarios</h3>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            Agregar Usuario
          </button>
        </div>
        <div className="mt-2">
          <DataTable columns={userColumns} data={usuarios} emptyMessage="No hay usuarios" />
        </div>
      </Card>

      <Card className="!p-0">
        <div className="flex items-center justify-between p-4 pb-0">
          <h3 className="text-base font-semibold text-gray-900">Sucursales</h3>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            Agregar Sucursal
          </button>
        </div>
        <div className="mt-2">
          <DataTable columns={branchColumns} data={sucursales} emptyMessage="No hay sucursales" />
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-base font-semibold text-gray-900">Roles y Permisos</h3>
        <div className="space-y-4">
          {[
            { rol: "Admin", permisos: ["Gestion completa del sistema", "CRUD de usuarios y sucursales", "Configuracion de WhatsApp API", "Acceso a todos los reportes"] },
            { rol: "Supervisor", permisos: ["Ver dashboard y reportes", "Gestionar codigos de su sucursal", "Ver historial de mensajes", "Exportar datos"] },
            { rol: "Operador", permisos: ["Generar y enviar codigos", "Ver codigos de su sucursal", "Registrar canjeos"] },
          ].map((role) => (
            <div key={role.rol} className="rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-900">{role.rol}</h4>
                <button className="text-sm text-blue-600 hover:text-blue-800">Editar</button>
              </div>
              <ul className="mt-2 space-y-1">
                {role.permisos.map((p, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
