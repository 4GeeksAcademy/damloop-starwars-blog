import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ScrollToTop from "../components/ScrollToTop.jsx";

export const Layout = ({ context }) => {
  const { store } = context;

  useEffect(() => {
    document.body.className = "";
    document.body.classList.add(`theme-${store.theme}`);
  }, [store.theme]);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="container mt-4">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
