import React from "react";
import NewsCard from "./NewsCard";

export default function NewsSection() {
  const news = [
    {
      title: "Cómo mejorar el control de peso en tu lote",
      description: "Técnicas modernas para optimizar el seguimiento y aumentar la productividad.",
      image: "https://images.unsplash.com/photo-1598970434795-0c54fe7c0649",
    },
    {
      title: "La trazabilidad digital llega al Beni",
      description: "Nuevas tecnologías para el control sanitario y comercialización del ganado.",
      image: "https://images.unsplash.com/photo-1506617420156-8e4536971650",
    },
  ];

  return (
    <section className="mx-6 mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      {news.map((n, i) => (
        <NewsCard key={i} title={n.title} description={n.description} image={n.image} />
      ))}
    </section>
  );
}
