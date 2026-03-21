import { useEffect, useState } from "react";
import About from "./About"; // About component import
import Services from "./Services";
import Highlights from "../components/highlights";
import axios from "axios";
import Banner from "../components/Banner";

export default function Home() {
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(0);

  const API_URL = import.meta.env.VITE_API_URL;
  const VITE_API_ORIGIN = import.meta.env.VITE_API_ORIGIN;
  // Fetch slider images from backend
  const fetchSliders = async () => {
    try {
      const res = await axios.get(`${API_URL}/slider`);
      setSlides(res.data); // assuming res.data is an array of { image, title }
    } catch (err) {
      console.error("Error fetching sliders:", err);
    }
  };

  useEffect(() => {
    fetchSliders();
  }, []);

  // Slider auto-change
  useEffect(() => {
    if (slides.length === 0) return; // avoid interval if no slides

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides]);

  return (
    <>
      {/* HERO IMAGE + TEXT SLIDER */}
      <div className="relative md:h-screen h-80 w-full overflow-hidden">
        {slides[index] && (
          <>
            <img
              src={`${VITE_API_ORIGIN}${slides[index].image}`}
              alt={slides[index].title || "slide"}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-1000"
            />

            <div className="absolute inset-0 bg-black/50"></div>

            <div className="relative z-10 h-full flex items-center justify-center">
              <h1
                key={index}
                className="text-white text-4xl md:text-6xl font-bold text-center px-4 animate-fade"
              >
                {slides[index].title || slides[index].text}
              </h1>
            </div>
          </>
        )}
      </div>

      {/* ABOUT, SERVICES, HIGHLIGHTS */}
      <About showImage={false} />
      <Services Image={false} headingOnly={true} />
      <Banner/>
      <Highlights />
    </>
  );
}
