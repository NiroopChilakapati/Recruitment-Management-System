import { Outlet } from "react-router-dom";
import Navbar from "../components/common/navbar";

function MainLayout() {
  return (
    <>
      <Navbar />
      <main className="container mt-4">
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;
