import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div className="h-screen grid grid-cols-[16rem_1fr] grid-rows-[auto_1fr] ">
      <Header />
      <Sidebar />
      <main className="py-4 px-6">
        <Outlet />
      </main>
    </div>
  );
}
