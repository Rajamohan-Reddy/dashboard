import { useState } from "react";

import { Outlet } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import Navbar from "../components/dashboard/Navbar";

import MobileSidebar from "../components/dashboard/MobileSidebar";

function DashboardLayout() {

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white">

      <Sidebar />

      <MobileSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex flex-1 flex-col">

        <Navbar
          setSidebarOpen={setSidebarOpen}
        />

        <main className="flex-1 p-4 lg:p-8">

          <Outlet />

        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;