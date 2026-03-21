import React, { useState } from "react";
import axios from "axios";

const ServiceForm = () => {
  const [title, setTitle] = useState("");
  const [paragraph, setParagraph] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Image is required");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("paragraph", paragraph);
    formData.append("image", image);

    try {
      setLoading(true);

      await axios.post(`${API_URL}/service`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Service added successfully ✅");

      // Reset form
      setTitle("");
      setParagraph("");
      setImage(null);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow w-full">
      <h2 className="text-2xl font-bold mb-4">Add Service</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Service Title"
          className="w-full border p-3 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Service Description"
          className="w-full border p-3 rounded h-32"
          value={paragraph}
          onChange={(e) => setParagraph(e.target.value)}
          required
        />

        <input
          type="file"
          className="w-full border p-3 rounded"
          onChange={(e) => setImage(e.target.files[0])}
          accept="image/*"
          required
        />

        <button
          disabled={loading}
          className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Service"}
        </button>
      </form>
    </div>
  );
};

export default ServiceForm;
