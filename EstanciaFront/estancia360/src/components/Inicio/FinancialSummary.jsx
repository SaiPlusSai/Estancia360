import React from "react";
import { Card, CardHeader, CardContent, CardTitle } from "../ui/card";


export default function FinancialSummary() {
  return (
    <section className="mx-6 mt-8">
      <h3 className="font-[Montserrat] font-semibold text-lg mb-4">
        💰 Resumen financiero
      </h3>

      <Card className="bg-white shadow-sm p-4">
        <CardHeader>
          <CardTitle className="text-[#336c36]">
            Resumen de costos - Octubre 2025
          </CardTitle>
        </CardHeader>

        <CardContent>
          <ul className="text-sm space-y-1">
            <li className="flex justify-between">
              <span>Ventas</span>
              <span className="text-[#336c36] font-bold">+ Bs. 136,800</span>
            </li>

            <li className="flex justify-between text-red-600">
              <span>Compras</span>
              <span>- Bs. 85,000</span>
            </li>

            <li className="flex justify-between text-red-600">
              <span>Sanidad</span>
              <span>- Bs. 3,400</span>
            </li>

            <li className="flex justify-between text-red-600">
              <span>Alimentación</span>
              <span>- Bs. 6,000</span>
            </li>
          </ul>

          <div className="flex justify-between mt-3 border-t pt-2 font-bold text-[#336c36]">
            <span>Balance neto</span>
            <span>+ Bs. 42,400</span>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
