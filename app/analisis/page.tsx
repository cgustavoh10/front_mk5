"use client";

import { useEffect, useState } from "react";
import { KPICard } from "@/components/ui/Card";
import { RedemptionTrend } from "@/components/charts/RedemptionTrend";
import { ByBranchChart } from "@/components/charts/ByBranchChart";
import { ByStatusChart } from "@/components/charts/ByStatusChart";
import { TendenciaCanjeo, CanjeoPorSucursal, DistribucionEstado } from "@/lib/types";
import { getTendenciaCanjeos, getCanjeosPorSucursal, getDistribucionEstados } from "@/lib/api";

export default function AnalisisPage() {
  const [tendencia, setTendencia] = useState<TendenciaCanjeo[]>([]);
  const [porSucursal, setPorSucursal] = useState<CanjeoPorSucursal[]>([]);
  const [distribucion, setDistribucion] = useState<DistribucionEstado[]>([]);

  useEffect(() => {
    getTendenciaCanjeos().then(setTendencia);
    getCanjeosPorSucursal().then(setPorSucursal);
    getDistribucionEstados().then(setDistribucion);
  }, []);

  const totalCodigos = distribucion.reduce((sum, d) => sum + d.cantidad, 0);
  const canjeados = distribucion.find((d) => d.estado === "canjeado")?.cantidad || 0;
  const tasaCanjeo = totalCodigos > 0 ? ((canjeados / totalCodigos) * 100).toFixed(1) : "0";

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          label="Total Codigos"
          value={totalCodigos}
          change={12.5}
          icon={
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
            </svg>
          }
        />
        <KPICard
          label="Tasa de Canjeo"
          value={`${tasaCanjeo}%`}
          change={3.2}
          icon={
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <KPICard
          label="Costo Total"
          value="$2,450 MXN"
          change={-5.1}
          icon={
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <KPICard
          label="Sucursales Activas"
          value="4 / 5"
          icon={
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          }
        />
      </div>

      <RedemptionTrend data={tendencia} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ByBranchChart data={porSucursal} />
        <ByStatusChart data={distribucion} />
      </div>
    </div>
  );
}
