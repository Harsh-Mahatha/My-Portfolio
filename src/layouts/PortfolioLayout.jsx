import { Outlet } from "react-router-dom";
import Footer from "../components/organisms/Footer";
import NavBar from "../components/organisms/NavBar";

export default function PortfolioLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <NavBar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
