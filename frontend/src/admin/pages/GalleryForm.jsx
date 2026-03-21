import { useEffect, useState } from "react";
import axios from "axios";

const GalleryForm = () => {
  const [image, setImage] = useState(null);
  const [galleryList, setGalleryList] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;        // http://localhost:5000/api
  const API_ORIGIN = import.meta.env.VITE_API_ORIGIN;  // http://localhost:5000

  // Fetch gallery images
  const fetchGallery = async () => {
    try {
      const res = await axios.get(`${API_URL}/gallery`);
      setGalleryList(res.data);
    } catch (error) {
      console.error("Failed to fetch gallery", error);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  // Add image
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return alert("Please select an image");

    const formData = new FormData();
    formData.append("image", image);

    try {
      setLoading(true);
      await axios.post(`${API_URL}/gallery`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setImage(null);
      fetchGallery();
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Delete image
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this image?")) return;

    try {
      await axios.delete(`${API_URL}/gallery/${id}`);
      fetchGallery();
    } catch (error) {
      console.error("Delete failed", error);
      alert("Delete failed");
    }
  };

  return (
    <div className="space-y-8">

      {/* FORM */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">Add Image</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="file"
            className="w-full border p-3 rounded"
            onChange={(e) => setImage(e.target.files[0])}
            accept="image/*"
            required
          />

          <button
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Save"}
          </button>
        </form>
      </div>

      {/* IMAGE TABLE */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Gallery Images</h2>

        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-3">Image</th>
              <th className="border p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {galleryList.length === 0 ? (
              <tr>
                <td colSpan="2" className="text-center p-4 text-gray-500">
                  No Images Found
                </td>
              </tr>
            ) : (
              galleryList.map((item) => {
                const imageUrl = item.image
                  ? `${API_ORIGIN}${item.image}`
                  : "https://via.placeholder.com/150";

                return (
                  <tr key={item._id}>
                    <td className="border p-3">
                      <img
                        src={imageUrl}
                        alt="gallery"
                        className="w-32 h-24 object-cover rounded"
                      />
                    </td>

                    <td className="border p-3 text-center">
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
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
  );
};

export default GalleryForm;
