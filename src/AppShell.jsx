import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import useGlobalReducer from "./hooks/useGlobalReducer.jsx";
import Detail from "./views/Detail.jsx";
import Home from "./views/Home.jsx";

const AppShell = () => {
  const { store } = useGlobalReducer();

  useEffect(() => {
    document.body.className = `theme-${store.theme}`;
  }, [store.theme]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar />
        <main className="container page-shell">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/:type/:uid" element={<Detail />} />
            <Route path="/single/:type/:uid" element={<Detail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default AppShell;
