import React from "react";

export default function NewsCard({ title, description, image }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-md transition-all overflow-hidden">
      <img src={image} alt={title} className="h-40 w-full object-cover" />
      <div className="p-4">
        <h4 className="font-[Montserrat] text-[#243453] font-semibold">{title}</h4>
        <p className="text-sm text-gray-600 mb-2">{description}</p>
        <a href="#" className="text-[#336c36] font-medium text-sm hover:underline">
          Leer más →
        </a>
      </div>
    </div>
  );
}
