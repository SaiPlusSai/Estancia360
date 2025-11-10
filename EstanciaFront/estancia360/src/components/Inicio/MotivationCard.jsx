import React from "react";
import { Scale } from "lucide-react";

export default function MotivationCard() {
  return (
    <section className="mx-6 mt-8 bg-[#e6f4ea] border border-[#7aa641] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between text-[#243453]">
      <div className="flex items-center gap-3">
        <Scale className="text-[#336c36]" />
        <div>
          <p className="font-semibold">¡Tu estancia está por encima del promedio!</p>
          <p className="text-sm">
            Con un peso promedio de 425 kg, estás superando el promedio nacional por 40 kg. 
            Continúa con tus buenas prácticas de manejo y alimentación.
          </p>
        </div>
      </div>
    </section>
  );
}
