import { useEffect, useState } from "react";
import axios from "axios";

const Servicelist = () => {
  const [services, setServices] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL;        // http://localhost:5000/api
  const API_ORIGIN = import.meta.env.VITE_API_ORIGIN;  // http://localhost:5000

  // Fetch services
  const fetchServices = async () => {
    try {
      const res = await axios.get(`${API_URL}/service`);
      setServices(res.data);
    } catch (error) {
      console.error("Error fetching services", error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Delete service
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;

    try {
      await axios.delete(`${API_URL}/service/${id}`);
      fetchServices(); // refresh list
    } catch (error) {
      console.error("Delete failed", error);
      alert("Failed to delete");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Service List</h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-3 border">Sr No</th>
              <th className="p-3 border">Image</th>
              <th className="p-3 border">Title</th>
              <th className="p-3 border">Paragraph</th>
              <th className="p-3 border">Action</th>
            </tr>
          </thead>

          <tbody>
            {services.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No services found
                </td>
              </tr>
            ) : (
              services.map((item, index) => {
                const imageUrl = item.image
                  ? `${API_ORIGIN}${item.image}`
                  : "https://via.placeholder.com/80";

                return (
                  <tr key={item._id} className="text-center hover:bg-gray-100">
                    <td className="p-3 border">{index + 1}</td>

                    <td className="p-3 border">
                      <img
                        src={imageUrl}
                        alt={item.title}
                        className="w-16 h-16 object-cover mx-auto rounded"
                      />
                    </td>

                    <td className="p-3 border font-semibold">
                      {item.title}
                    </td>

                    <td className="p-3 border text-left">
                      {item.paragraph}
                    </td>

                    <td className="p-3 border">
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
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

export default Servicelist;
