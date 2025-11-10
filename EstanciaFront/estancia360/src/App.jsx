import React from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Inicio from "./pages/Inicio";
// más adelante importarás otras páginas: Registros, Reportes, Perfil

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow mt-20">
        <Inicio />
      </main>
      <Footer />
    </div>
  );
}
