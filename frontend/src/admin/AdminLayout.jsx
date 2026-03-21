import React, { useState } from "react";
import Adminnavbar from "./Adminnavbar";
import Sidebar from "./Sidebar";
import Adminfooter from "./Adminfooter";
import Deshboard from "./Deshboard";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
      <div className="flex flex-col min-h-screen bg-gray-100">

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

        {/* Right Section */}
        <div className="flex flex-col flex-1 md:ml-64">
          {/* Navbar */}
          <Adminnavbar setSidebarOpen={setSidebarOpen} />

          {/* Main content */}
          <main className="p-6 flex-1">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Footer */}
      <Adminfooter />
    </div>
  );
};

export default AdminLayout;
