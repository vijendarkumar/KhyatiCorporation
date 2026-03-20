import React from "react";

const highlights = [
  {
    text: "Premium Quality",
    image: "https://images.unsplash.com/photo-1581091215360-0b8511a452b6",
  },
  {
    text: "Lowest Price",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
  },
  {
    text: "Express Services",
    image: "https://images.unsplash.com/photo-1508873699372-7ae4e66c6c6b",
  },
];

const HighlightsSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
        We are Dedicated To
      </h1>

      <div className="grid gap-6 md:grid-cols-3">
        {highlights.map((item, index) => (
          <div
            key={index}
            className="relative h-64 md:h-[80vh] w-full rounded-lg overflow-hidden shadow-lg"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.text}
              className="w-full h-full object-cover"
            />

            {/* Overlay Text */}
            <div className="absolute bottom-0 w-full bg-black/50 text-white text-center py-4 font-semibold text-lg md:text-xl">
              {item.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HighlightsSection;
