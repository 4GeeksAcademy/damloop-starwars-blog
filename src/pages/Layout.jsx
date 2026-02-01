import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ScrollToTop from "../components/ScrollToTop.jsx";

export const Layout = ({ context }) => {
  const { dispatch } = context;

  useEffect(() => {
    const loadData = async () => {
      const endpoints = [
        { key: "people", url: "https://www.swapi.tech/api/people" },
        { key: "planets", url: "https://www.swapi.tech/api/planets" },
        { key: "vehicles", url: "https://www.swapi.tech/api/vehicles" },
      ];

      for (let ep of endpoints) {
        const res = await fetch(ep.url);
        const json = await res.json();
        dispatch({ type: "SET_DATA", payload: { key: ep.key, data: json.results } });
      }
    };

    loadData();
  }, [dispatch]);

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
