"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { CodigoBadge, MensajeBadge } from "@/components/ui/Badge";
import { Codigo, MensajeWhatsApp, TimelineEvent, CodigoEstado } from "@/lib/types";
import { getCodigoById, getMensajesByCodigo } from "@/lib/api";

const estadoOrder: CodigoEstado[] = ["generado", "enviado", "entregado", "canjeado"];

function buildTimeline(codigo: Codigo): TimelineEvent[] {
  const events: TimelineEvent[] = [];
  events.push({ estado: "generado", fecha: codigo.fechaCreacion, descripcion: "Codigo generado" });
  if (codigo.fechaEnvio) {
    events.push({ estado: "enviado", fecha: codigo.fechaEnvio, descripcion: "Enviado por WhatsApp" });
  }
  if (codigo.fechaEntrega) {
    events.push({ estado: "entregado", fecha: codigo.fechaEntrega, descripcion: "Entregado al dispositivo" });
  }
  if (codigo.fechaCanjeo) {
    events.push({ estado: "canjeado", fecha: codigo.fechaCanjeo, descripcion: "Canjeado en sucursal" });
  }
  if (codigo.estado === "expirado") {
    events.push({ estado: "expirado", fecha: codigo.fechaExpiracion, descripcion: "Codigo expirado" });
  }
  return events;
}

function formatDateTime(date: string | null) {
  if (!date) return "-";
  return new Date(date).toLocaleString("es-MX", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

export default function CodigoDetallePage() {
  const params = useParams();
  const id = params.id as string;
  const [codigo, setCodigo] = useState<Codigo | null>(null);
  const [mensajes, setMensajes] = useState<MensajeWhatsApp[]>([]);

  useEffect(() => {
    getCodigoById(id).then(setCodigo);
    getMensajesByCodigo(id).then(setMensajes);
  }, [id]);

  if (!codigo) {
    return <div className="py-12 text-center text-gray-400">Cargando...</div>;
  }

  const timeline = buildTimeline(codigo);
  const currentIndex = estadoOrder.indexOf(codigo.estado as CodigoEstado);

  return (
    <div className="space-y-6">
      <Link href="/codigos" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800">
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver a codigos
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900 font-mono">{codigo.codigo}</h2>
                <p className="mt-1 text-sm text-gray-500">ID: {codigo.id}</p>
              </div>
              <CodigoBadge estado={codigo.estado} />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Cliente</p>
                <p className="font-medium text-gray-900">{codigo.cliente}</p>
              </div>
              <div>
                <p className="text-gray-500">Telefono</p>
                <p className="font-medium text-gray-900">{codigo.telefono}</p>
              </div>
              <div>
                <p className="text-gray-500">Sucursal</p>
                <p className="font-medium text-gray-900">{codigo.sucursal}</p>
              </div>
              <div>
                <p className="text-gray-500">Descuento</p>
                <p className="font-medium text-gray-900">
                  {codigo.tipo === "porcentaje" ? `${codigo.descuento}%` : `$${codigo.descuento} MXN`}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Creacion</p>
                <p className="font-medium text-gray-900">{formatDateTime(codigo.fechaCreacion)}</p>
              </div>
              <div>
                <p className="text-gray-500">Expiracion</p>
                <p className="font-medium text-gray-900">{formatDateTime(codigo.fechaExpiracion)}</p>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="mb-6 text-base font-semibold text-gray-900">Timeline</h3>
            <div className="space-y-0">
              {timeline.map((event, i) => {
                const isCompleted = i <= currentIndex || codigo.estado === "expirado";
                return (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                          isCompleted ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-400"
                        }`}
                      >
                        {isCompleted ? (
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          i + 1
                        )}
                      </div>
                      {i < timeline.length - 1 && (
                        <div className={`w-0.5 flex-1 min-h-8 ${isCompleted ? "bg-blue-600" : "bg-gray-200"}`} />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className={`text-sm font-medium ${isCompleted ? "text-gray-900" : "text-gray-400"}`}>
                        {event.descripcion}
                      </p>
                      <p className="text-xs text-gray-500">{formatDateTime(event.fecha)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="mb-4 text-base font-semibold text-gray-900">Mensajes WhatsApp</h3>
            {mensajes.length === 0 ? (
              <p className="text-sm text-gray-400">No hay mensajes registrados</p>
            ) : (
              <div className="space-y-3">
                {mensajes.map((msg) => (
                  <div key={msg.id} className="rounded-lg border border-gray-100 p-3">
                    <div className="flex items-center justify-between">
                      <MensajeBadge estado={msg.estado} />
                      <span className="text-xs text-gray-400">{formatDateTime(msg.fechaEnvio)}</span>
                    </div>
                    {msg.error && (
                      <p className="mt-2 text-xs text-red-600">{msg.error}</p>
                    )}
                    <p className="mt-1 text-xs text-gray-500">Costo: ${msg.costoUsd.toFixed(2)} USD</p>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card>
            <h3 className="mb-4 text-base font-semibold text-gray-900">Fechas</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Creacion</span>
                <span className="text-gray-900">{formatDateTime(codigo.fechaCreacion)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Envio</span>
                <span className="text-gray-900">{formatDateTime(codigo.fechaEnvio)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Entrega</span>
                <span className="text-gray-900">{formatDateTime(codigo.fechaEntrega)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Canjeo</span>
                <span className="text-gray-900">{formatDateTime(codigo.fechaCanjeo)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Expiracion</span>
                <span className="text-gray-900">{formatDateTime(codigo.fechaExpiracion)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
