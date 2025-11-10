import React from "react";
import { Badge } from "@/components/ui/badge";

export default function WelcomeBanner() {
  return (
    <section className="flex justify-between items-center mx-6 mt-6 bg-gradient-to-r from-[#4c9c4c] to-[#7aa641] rounded-2xl px-8 py-5 text-white shadow-sm">
      <div>
        <h2 className="font-[Montserrat] font-semibold text-lg flex items-center gap-2">
          👋 Bienvenido, <span className="font-bold">Carlos Mendoza</span>
        </h2>
        <p className="text-sm opacity-90 mt-1">
          Última sincronización: hace 2 horas
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Badge className="bg-[#4ade80] text-[#1a3b1a] font-semibold px-3 py-1 rounded-full">
          Online
        </Badge>
      </div>
    </section>
  );
}
