import React from "react";
import WelcomeBanner from "../components/Inicio/WelcomeBanner";
import MetricCards from "../components/Inicio/MetricCards";
import ComparativaChart from "../components/Inicio/ComparativaChart";
import FinancialSummary from "../components/Inicio/FinancialSummary";
import NewsSection from "../components/Inicio/NewsSection";
import MotivationCard from "../components/Inicio/MotivationCard";

export default function Inicio() {
  return (
    <div className="bg-[#f3f1e6] min-h-screen pb-10">
      <WelcomeBanner />
      <MetricCards />
      <ComparativaChart />
      <FinancialSummary />
      <NewsSection />
      <MotivationCard />
    </div>
  );
}
