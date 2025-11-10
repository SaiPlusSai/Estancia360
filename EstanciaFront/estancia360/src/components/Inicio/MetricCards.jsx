import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, CalendarDays, Syringe, TrendingUp } from "lucide-react";

export default function MetricCards() {
  const metrics = [
    {
      icon: <Leaf className="text-white" size={22} />,
      bgColor: "bg-[#336c36]",
      label: "Total de cabezas",
      value: 125,
    },
    {
      icon: <CalendarDays className="text-white" size={22} />,
      bgColor: "bg-[#7aa641]",
      label: "Nacimientos (Oct)",
      value: 8,
    },
    {
      icon: <Syringe className="text-white" size={22} />,
      bgColor: "bg-[#e2772a]",
      label: "Vacunas aplicadas",
      value: 42,
    },
    {
      icon: <TrendingUp className="text-white" size={22} />,
      bgColor: "bg-[#336c36]",
      label: "Balance financiero",
      value: "+Bs. 42,400",
      date: "Oct 2025",
    },
  ];

  return (
    <section className="mx-6 mt-8">
      <h3 className="font-[Montserrat] font-semibold text-[#2c2c2c] text-base mb-4">
        📊 Resumen de tu estancia
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((m, i) => (
          <Card
            key={i}
            className="bg-white border border-[#f0f0f0] rounded-2xl shadow-sm hover:shadow-md transition-all duration-200"
          >
            <CardContent className="flex flex-col items-center text-center p-5 space-y-3">
              <div
                className={`${m.bgColor} flex items-center justify-center w-10 h-10 rounded-xl shadow-md`}
              >
                {m.icon}
              </div>
              <p className="text-sm text-[#555]">{m.label}</p>
              <p className="text-2xl font-bold text-[#2c2c2c]">
                {m.value}
              </p>
              {m.date && (
                <p className="text-xs text-[#8c8c8c] font-[500]">{m.date}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
