import React from "react";
import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function ComparativaChart() {
  const data = [
    { mes: "Ago", nacional: 385, estancia: 425 },
    { mes: "Sep", nacional: 390, estancia: 420 },
    { mes: "Oct", nacional: 385, estancia: 425 },
  ];

  return (
    <section className="mx-6 mt-8">
      <h3 className="font-[Montserrat] font-semibold text-lg mb-4">⚖️ Comparativa Nacional</h3>
      <Card className="bg-white p-4 shadow-sm">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="nacional" stroke="#92400e" strokeWidth={2} />
            <Line type="monotone" dataKey="estancia" stroke="#336c36" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </section>
  );
}
