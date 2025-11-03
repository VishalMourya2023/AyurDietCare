import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Header/>
      <div className="flex min-h-screen ">
        {/* Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Right-side Page Content */}
        <main className="flex-1 p-6 overflow-y-auto transition-all duration-300">
          <Outlet />
        </main>
      </div>
    </>
  );
}
