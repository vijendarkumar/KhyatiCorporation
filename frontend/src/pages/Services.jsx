import { useEffect, useState } from "react";
import axios from "axios";

const Services = ({ Image = true, headingOnly = false }) => {
  const [services, setServices] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL;       // http://localhost:5000/api
  const API_ORIGIN = import.meta.env.VITE_API_ORIGIN; // http://localhost:5000

  // Fetch services from backend
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get(`${API_URL}/service`);
        setServices(res.data);
      } catch (err) {
        console.error("Failed to load services", err);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="w-full">

      {/* HERO IMAGE OR HEADING */}
      {Image ? (
        <div className="h-[70vh] relative flex items-center justify-center">
          <img
            src=""
            alt="about header"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <h1 className="relative z-10 text-white text-4xl md:text-5xl font-bold">
            Our Services
          </h1>
        </div>
      ) : headingOnly ? (
        <h1 className="text-4xl md:text-5xl font-bold text-center">
          Our Services
        </h1>
      ) : null}

      {/* SERVICE CARDS */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.length === 0 ? (
            <p className="col-span-3 text-center text-gray-500">
              No services available
            </p>
          ) : (
            services.map((service) => {
              const imageUrl = service.image
                ? `${API_ORIGIN}${service.image}`
                : "https://via.placeholder.com/400x300";

              return (
                <div
                  key={service._id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer"
                >
                  <div className="overflow-hidden h-48">
                    <img
                      src={imageUrl}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <h2 className="text-xl font-bold mb-2">
                      {service.title}
                    </h2>
                    <p className="text-gray-600">
                      {service.paragraph}
                    </p>
                  </div>
                </div>
              );
            })
          )}

        </div>
      </div>
    </div>
  );
};

export default Services;
