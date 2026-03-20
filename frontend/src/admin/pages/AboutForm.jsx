import React, { useEffect, useState } from "react";
import axios from "axios";

const AboutForm = () => {
  const [title, setTitle] = useState("");
  const [paragraph, setParagraph] = useState("");
  const [image, setImage] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  // Load existing About
  const fetchAbout = async () => {
    try {
      const res = await axios.get(`${API_URL}/about`);
      if (res.data) {
        setTitle(res.data.heading || "");
        setParagraph(res.data.paragraph || "");
      }
      
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("heading", title);
      formData.append("paragraph", paragraph);
      if (image) formData.append("image", image);

      await axios.post(`${API_URL}/about`, formData);

      alert("About Updated Successfully ✅");
      setImage(null);
    } catch (err) {
      console.error(err);
      alert("Update Failed ❌");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow ">
      <h2 className="text-2xl font-bold mb-4">Update About Page</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="About Title"
          className="w-full border p-3 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="About Description"
          className="w-full border p-3 rounded h-32"
          value={paragraph}
          onChange={(e) => setParagraph(e.target.value)}
          required
        />

        <input
          type="file"
          className="w-full border p-3 rounded"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default AboutForm;
