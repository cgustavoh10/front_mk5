"use client";

import { useEffect, useState } from "react";
import { KPICard, Card } from "@/components/ui/Card";
import { DataTable, Column } from "@/components/ui/DataTable";
import { MensajeBadge } from "@/components/ui/Badge";
import { MensajeWhatsApp } from "@/lib/types";
import { getMensajesWhatsApp } from "@/lib/api";

export default function WhatsAppServicePage() {
  const [mensajes, setMensajes] = useState<MensajeWhatsApp[]>([]);

  useEffect(() => {
    getMensajesWhatsApp().then(setMensajes);
  }, []);

  const enviados = mensajes.filter((m) => m.estado !== "fallido").length;
  const entregados = mensajes.filter((m) => m.estado === "entregado" || m.estado === "leido").length;
  const fallidos = mensajes.filter((m) => m.estado === "fallido").length;
  const costoTotal = mensajes.reduce((sum, m) => sum + m.costoUsd, 0);
  const errores = mensajes.filter((m) => m.error);

  const formatDate = (date: string | null) => {
    if (!date) return "-";
    return new Date(date).toLocaleString("es-MX", {
      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit",
    });
  };

  const columns: Column<MensajeWhatsApp>[] = [
    { key: "cliente", header: "Cliente", render: (m) => m.cliente },
    { key: "telefono", header: "Telefono", render: (m) => <span className="font-mono text-xs">{m.telefono}</span> },
    { key: "estado", header: "Estado", render: (m) => <MensajeBadge estado={m.estado} /> },
    { key: "fechaEnvio", header: "Enviado", render: (m) => formatDate(m.fechaEnvio) },
    { key: "fechaEntrega", header: "Entregado", render: (m) => formatDate(m.fechaEntrega) },
    { key: "fechaLectura", header: "Leido", render: (m) => formatDate(m.fechaLectura) },
    { key: "costo", header: "Costo", render: (m) => `$${m.costoUsd.toFixed(2)}` },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          label="Mensajes Enviados"
          value={enviados}
          change={8.3}
          icon={
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          }
        />
        <KPICard
          label="Entregados"
          value={entregados}
          change={5.1}
          icon={
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <KPICard
          label="Fallidos"
          value={fallidos}
          change={-15.0}
          icon={
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <KPICard
          label="Costo del Servicio"
          value={`$${costoTotal.toFixed(2)} USD`}
          icon={
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      <Card className="!p-0">
        <div className="p-4 pb-0">
          <h3 className="text-base font-semibold text-gray-900">Historial de Envios</h3>
        </div>
        <div className="mt-2">
          <DataTable columns={columns} data={mensajes} emptyMessage="No hay mensajes" />
        </div>
      </Card>

      {errores.length > 0 && (
        <Card>
          <h3 className="mb-4 text-base font-semibold text-gray-900">Errores Recientes</h3>
          <div className="space-y-3">
            {errores.map((msg) => (
              <div key={msg.id} className="flex items-start gap-3 rounded-lg border border-red-100 bg-red-50 p-3">
                <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-red-800">{msg.cliente} ({msg.telefono})</p>
                  <p className="text-sm text-red-600">{msg.error}</p>
                  <p className="mt-1 text-xs text-red-400">{formatDate(msg.fechaEnvio)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card>
        <h3 className="mb-4 text-base font-semibold text-gray-900">Metricas de Uso de API</h3>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          <div>
            <p className="text-sm text-gray-500">Requests hoy</p>
            <p className="text-xl font-bold text-gray-900">127</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Tasa de exito</p>
            <p className="text-xl font-bold text-green-600">94.5%</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Latencia promedio</p>
            <p className="text-xl font-bold text-gray-900">245ms</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Cuota mensual</p>
            <p className="text-xl font-bold text-gray-900">1,250 / 10,000</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
