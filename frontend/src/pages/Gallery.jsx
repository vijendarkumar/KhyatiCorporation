import { useEffect, useState } from "react";
import axios from "axios";

const Gallery = () => {
  const [galleryImages, setGalleryImages] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL;        // http://localhost:5000/api
  const API_ORIGIN = import.meta.env.VITE_API_ORIGIN;  // http://localhost:5000

  // Fetch gallery images
  const fetchGallery = async () => {
    try {
      const res = await axios.get(`${API_URL}/gallery`);
      setGalleryImages(res.data);
    } catch (error) {
      console.error("Gallery fetch error", error);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  return (
    <div>
      {/* TOP BANNER */}
      <div className="h-[70vh] relative flex items-center justify-center">
          <img
            src=""
            alt="about header"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <h1 className="relative z-10 text-white text-4xl md:text-5xl font-bold">
             Gallery
          </h1>
        </div>

      {/* GALLERY GRID */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {galleryImages.length === 0 ? (
          <p className="text-center text-gray-500">No images found</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryImages.map((item) => {
              const imageUrl = item.image
                ? `${API_ORIGIN}${item.image}`
                : "https://via.placeholder.com/300";

              return (
                <div
                  key={item._id}
                  className="overflow-hidden rounded-xl shadow group"
                >
                  <img
                    src={imageUrl}
                    alt="gallery"
                    className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
