import React from "react";
import { Badge } from "@/components/ui/badge";

export default function Header() {
  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="flex justify-between items-center px-8 py-3">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Estancia360" className="h-10" />
          <nav className="flex gap-6 font-[Montserrat] text-[#243453]">
            <a href="#" className="font-semibold text-[#336c36]">Inicio</a>
            <a href="#">Mis registros</a>
            <a href="#">Reportes</a>
            <a href="#">Perfil</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-[#7aa641] text-white">Online</Badge>
          <div className="bg-[#243453] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">CM</div>
        </div>
      </div>
    </header>
  );
}
