import React, { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL;
const IMAGE_URL = import.meta.env.VITE_API_ORIGIN;

const SettingForm = () => {

  const [settings, setSettings] = useState({
    Logo: null,
    mobile1: "",
    mobile2: "",
    email: "",
    location: "",
    instagram: "",
    facebook: "",
    whatsapp: "",
  });

  const [oldData, setOldData] = useState(null);
  const [loading,setLoading] = useState(false);
  const [message,setMessage] = useState("");

  /* ================= FETCH SETTINGS ================= */

  const fetchSettings = async () => {
    try {

      const res = await fetch(`${API}/setting`);
      const data = await res.json();

      if (data) {

        setOldData(data);

        setSettings({
          Logo: null,
          mobile1: data.mobile1 || "",
          mobile2: data.mobile2 || "",
          email: data.email || "",
          location: data.location || "",
          instagram: data.instagram || "",
          facebook: data.facebook || "",
          whatsapp: data.whatsapp || "",
        });

      }

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  /* ================= INPUT CHANGE ================= */

  const handleChange = (e) => {

    const { name, value, files } = e.target;

    setSettings((prev)=>({
      ...prev,
      [name]: files ? files[0] : value
    }));

  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {

    e.preventDefault();

    try{

      setLoading(true);

      const formData = new FormData();

      Object.keys(settings).forEach((key)=>{

        if(settings[key]){
          formData.append(key,settings[key]);
        }

      });

      const res = await fetch(`${API}/setting`,{
        method:"POST",
        body:formData
      });

      const data = await res.json();

      setMessage("Settings Updated Successfully");

      fetchSettings();

    }catch(err){

      console.log(err);

      setMessage("Something went wrong");

    }finally{

      setLoading(false);

    }

  };

  return (
    <div className="bg-white p-6 rounded-xl shadow w-full">

      <h2 className="text-2xl font-bold mb-6">
        Website Settings
      </h2>

      {message && (
        <p className="mb-4 text-green-600 font-medium">
          {message}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-4"
      >

        {/* LOGO */}
        <input
          type="file"
          name="Logo"
          onChange={handleChange}
          className="border p-3 rounded"
        />

        {/* MOBILE 1 */}
        <input
          type="text"
          name="mobile1"
          placeholder="Mobile Number 1"
          value={settings.mobile1}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        {/* MOBILE 2 */}
        <input
          type="text"
          name="mobile2"
          placeholder="Mobile Number 2"
          value={settings.mobile2}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        {/* EMAIL */}
        <input
          type="email"
          name="email"
          placeholder="Email ID"
          value={settings.email}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        {/* WHATSAPP */}
        <input
          type="text"
          name="whatsapp"
          placeholder="WhatsApp Number"
          value={settings.whatsapp}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        {/* INSTAGRAM */}
        <input
          type="text"
          name="instagram"
          placeholder="Instagram Link"
          value={settings.instagram}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        {/* FACEBOOK */}
        <input
          type="text"
          name="facebook"
          placeholder="Facebook Link"
          value={settings.facebook}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        {/* LOCATION */}
        <input
          type="text"
          name="location"
          placeholder="Office Location"
          value={settings.location}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        {/* BUTTON */}
        <button
          disabled={loading}
          className="bg-blue-600 text-white py-3 rounded hover:bg-blue-700 md:col-span-2"
        >
          {loading ? "Saving..." : "Save Settings"}
        </button>

      </form>

      {/* OLD LOGO */}

      {oldData?.Logo && (
        <div className="mt-6">

          <p className="font-semibold mb-2">
            Current Logo
          </p>

          <img
            src={`${IMAGE_URL}${oldData.Logo}`}
            alt="logo"
            className="h-16"
          />

        </div>
      )}

    </div>
  );
};

export default SettingForm;