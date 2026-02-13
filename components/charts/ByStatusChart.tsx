"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { PieLabelRenderProps } from "recharts";
import { DistribucionEstado } from "@/lib/types";
import { Card } from "@/components/ui/Card";

interface ByStatusChartProps {
  data: DistribucionEstado[];
}

const COLORS: Record<string, string> = {
  generado: "#9ca3af",
  enviado: "#3b82f6",
  entregado: "#8b5cf6",
  canjeado: "#10b981",
  expirado: "#ef4444",
};

export function ByStatusChart({ data }: ByStatusChartProps) {
  return (
    <Card>
      <h3 className="mb-4 text-base font-semibold text-gray-900">Distribucion por Estado</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              dataKey="cantidad"
              nameKey="estado"
              paddingAngle={2}
              label={(props: PieLabelRenderProps) => `${props.name}: ${props.value}`}
            >
              {data.map((entry) => (
                <Cell key={entry.estado} fill={COLORS[entry.estado] || "#6b7280"} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "13px" }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
