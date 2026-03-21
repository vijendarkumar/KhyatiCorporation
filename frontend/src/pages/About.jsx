import React, { useEffect, useState } from "react";
import axios from "axios";

const About = ({ showImage = true }) => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Env variable access (CRA / Vite safe)
  const apiUrl = import.meta.env.VITE_API_URL;
  const originUrl =import.meta.env.VITE_API_ORIGIN;

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const { data } = await axios.get(`${apiUrl}/about`);
        setAboutData(data);
      } catch (err) {
        console.error("Error fetching About:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, [apiUrl]);

  if (loading)
    return <p className="text-center py-10 text-gray-500">Loading About info...</p>;

  if (error)
    return <p className="text-center py-10 text-red-500">Failed to load About info</p>;

  const imageUrl = aboutData?.image
    ? `${originUrl}${aboutData.image}`
    : "https://via.placeholder.com/600x400";

  return (
    <>
      {/* Hero / Header */}
      {showImage && (
        <div className="h-[70vh] relative flex items-center justify-center">
          <img
            src={imageUrl}
            alt="about header"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <h1 className="relative z-10 text-white text-4xl md:text-5xl font-bold">
            About Us
          </h1>
        </div>
      )}

      {/* About Content */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-6xl font-bold mb-7">
              {aboutData.heading || "About Us"}
            </h1>
            <h4 className="text-gray-600  text-lg">
              {aboutData.paragraph ||
                "We provide professional services to help businesses grow online."}
            </h4>
          </div>
          <div>
            <img src={imageUrl} alt="about" className="rounded-xl shadow-lg" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
