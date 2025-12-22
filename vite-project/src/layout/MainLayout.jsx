import Sidebar from "../SideBar/SideBar";
import { Outlet } from "react-router-dom";
import Nav from "./Nav";

const Layout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-[#1a1a1a]">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Nav />  {/* Yuqori panel */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet /> {/* Sahifa kontenti shu yerda */}
        </main>
      </div>
    </div>
  );
};

export default Layout;
