import React from "react";

export function Card({ children, className }) {
  return <div className={`rounded-xl bg-white shadow p-4 ${className}`}>{children}</div>;
}

export function CardHeader({ children }) {
  return <div className="mb-2">{children}</div>;
}

export function CardContent({ children }) {
  return <div>{children}</div>;
}

export function CardTitle({ children }) {
  return <h4 className="font-semibold text-[#243453]">{children}</h4>;
}
