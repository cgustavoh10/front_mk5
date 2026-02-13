"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TendenciaCanjeo } from "@/lib/types";
import { Card } from "@/components/ui/Card";

interface RedemptionTrendProps {
  data: TendenciaCanjeo[];
}

export function RedemptionTrend({ data }: RedemptionTrendProps) {
  const formatted = data.map((d) => ({
    ...d,
    fecha: d.fecha.slice(5),
  }));

  return (
    <Card>
      <h3 className="mb-4 text-base font-semibold text-gray-900">Tendencia de Canjeos - Ultimos 30 dias</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={formatted} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="fecha" tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <Tooltip
              contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "13px" }}
            />
            <Legend />
            <Line type="monotone" dataKey="envios" stroke="#3b82f6" strokeWidth={2} dot={false} name="Envios" />
            <Line type="monotone" dataKey="canjeos" stroke="#10b981" strokeWidth={2} dot={false} name="Canjeos" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
