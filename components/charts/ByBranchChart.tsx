"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { CanjeoPorSucursal } from "@/lib/types";
import { Card } from "@/components/ui/Card";

interface ByBranchChartProps {
  data: CanjeoPorSucursal[];
}

export function ByBranchChart({ data }: ByBranchChartProps) {
  return (
    <Card>
      <h3 className="mb-4 text-base font-semibold text-gray-900">Canjeos por Sucursal</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="sucursal" tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <Tooltip
              contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "13px" }}
            />
            <Legend />
            <Bar dataKey="generados" fill="#93c5fd" name="Generados" radius={[4, 4, 0, 0]} />
            <Bar dataKey="canjeos" fill="#2563eb" name="Canjeados" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
