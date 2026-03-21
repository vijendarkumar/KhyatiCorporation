import React, { useEffect, useState } from "react";
import { FaPhone, FaWhatsapp, FaFacebookF, FaMapMarkerAlt } from "react-icons/fa";

const API = import.meta.env.VITE_API_URL;

const iconClasses = "text-white w-10 h-10 flex items-center justify-center rounded-full text-xl";

const Contact = ({ Image = true }) => {
  const [contact, setContact] = useState(null);

  useEffect(() => {
    fetch(`${API}/setting`)
      .then((res) => res.json())
      .then((data) => {
        console.log("API setting:", data);
        setContact(data);
      })
      .catch((err) => console.log(err));
  }, []);

  if (!contact) {
    return <p className="text-center">Loading...</p>;
  }

  return (
    <div>

      {/* HERO */}
      {Image && (
        <div className="h-[70vh] relative flex items-center justify-center">
          <img
            src="/contact.jpg"
            alt="contact"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <h1 className="relative z-10 text-white text-4xl font-bold">
            Contact Us
          </h1>
        </div>
      )}

      {/* CARD */}
      <div className="max-w-6xl mx-auto px-6 py-16">
  <div className="grid md:grid-cols-2 gap-10 items-center">

    {/* LEFT SIDE - GOOGLE MAP */}
    {contact?.location && (
      <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-xl">
        <iframe
          title="Google Map"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={`https://www.google.com/maps?q=${contact.location}&output=embed`}
        ></iframe>
      </div>
    )}

    {/* RIGHT SIDE - CONTACT CARD */}
    <div className="bg-white rounded-2xl shadow-xl p-8 text-center">

      {/* Icons */}
      <div className="flex justify-center gap-4 mb-6">

        <a href={`tel:${contact.mobile1}`} className="bg-blue-500">
          <div className={iconClasses}><FaPhone /></div>
        </a>

        <a
          href={`https://wa.me/${contact.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="bg-green-500"
        >
          <div className={iconClasses}><FaWhatsapp /></div>
        </a>

        {contact.facebook && (
          <a
            href={contact.facebook}
            target="_blank"
            rel="noreferrer"
            className="bg-[#1877F2]"
          >
            <div className={iconClasses}><FaFacebookF /></div>
          </a>
        )}

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${contact.location}`}
          target="_blank"
          rel="noreferrer"
          className="bg-red-500"
        >
          <div className={iconClasses}><FaMapMarkerAlt /></div>
        </a>

      </div>

      {/* Content */}
      <h2 className="text-2xl font-bold mb-4">
        Contact Information
      </h2>

      <p className="text-gray-700 mb-2">
        📞 {contact.mobile1}
      </p>

      <p className="text-gray-700 mb-2">
        💬 {contact.whatsapp}
      </p>

      <p className="text-gray-700 mb-2">
        📍 {contact.location}
      </p>

      <p className="text-gray-500 italic">
        Available 10:00 AM - 6:30 PM
      </p>

    </div>

  </div>
</div>
    </div>
  );
};

export default Contact;