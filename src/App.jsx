
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Academy from "./pages/Academy";
import Contact from "./pages/Contact";
import ProjectDetails from "./pages/ProjectDetails";
import Testimonials from "./pages/Testimonials";

function AppLayout() {
  const location = useLocation();
  
  useEffect(() => {
  window.scrollTo(0, 0);
}, [location.pathname]);


  const hideFooter = location.pathname === "/contact";

  return (
    <div className="portfolio-background text-[var(--text-primary)]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 lg:px-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects/:projectId" element={<ProjectDetails />} />
          <Route path="/testimonials" element={<Testimonials />} />

<Route
  path="*"
  element={
    <h1 className="text-4xl font-bold py-20">
      NO MATCHING ROUTE
    </h1>
  }
/>
        </Routes>
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
