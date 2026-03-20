import React, { useState, useEffect } from "react";
import axios from "axios";

const SliderForm = () => {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);
  const [sliderList, setSliderList] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL; // Vite env
  const VITE_API_ORIGIN = import.meta.env.VITE_API_ORIGIN;

  // Fetch sliders from backend
  const fetchSliders = async () => {
    try {
      const res = await axios.get(`${API_URL}/slider`);
      setSliderList(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSliders();
  }, []);

  // Submit form (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    if (image) formData.append("image", image);

    try {
      if (editId) {
        // Update slider
        await axios.put(`${API_URL}/slider/${editId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        // Add slider
        await axios.post(`${API_URL}/slider`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setTitle("");
      setImage(null);
      setEditId(null);
      fetchSliders(); // Refresh list
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (item) => {
    setTitle(item.title);
    setEditId(item._id);
    setImage(null); // image will be replaced only if user uploads new
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/slider/${id}`);
      fetchSliders();
    } catch (err) {
      console.error(err);
    }
  };
  

  return (
    <>
    <div className="space-y-8">
      {/* FORM */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">
          {editId ? "Edit Slider" : "Add Slider"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Slider Title"
            className="w-full border p-3 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="file"
            className="w-full border p-3 rounded"
            onChange={(e) => setImage(e.target.files[0])}
            required={!editId} // required only when adding
          />

          <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
            {editId ? "Update" : "Save"}
          </button>
        </form>
      </div>

      {/* TABLE */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Slider List</h2>

        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-3 text-left">Image</th>
              <th className="border p-3 text-left">Title</th>
              <th className="border p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {sliderList.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center p-4 text-gray-500">
                  No Slider Found
                </td>
              </tr>
            ) : (
              sliderList.map((item) => {
                 const imageUrl = item.image
                    ? `${VITE_API_ORIGIN}${item.image}` // backend path, e.g., /uploads/filename.jpg
                    : "https://via.placeholder.com/150x100";
                return (
                  <tr key={item._id}>
                    <td className="border p-3">
                      <img 
                      className="h-36 w-52"
                        src={imageUrl}
                        alt={item.title}
                      />
                    </td>
                    <td className="border p-3">{item.title}</td>
                    <td className="border p-3 text-center space-x-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="bg-green-600 text-white px-4 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="bg-red-600 text-white px-4 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

    </div>
    </>
  );
};

export default SliderForm;
