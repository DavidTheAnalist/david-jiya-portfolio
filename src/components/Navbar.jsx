
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 10);
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Academy", path: "/academy" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
  className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
  scrolled
    ? "bg-white/95 backdrop-blur-md border-gray-200 shadow-md"
    : "bg-white border-gray-200 shadow-none"
}`}
>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Navbar Header */}
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="text-2xl font-bold tracking-tight text-black"
          >
            DAVID JIYA<span className="text-gray-400">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-black border-b-2 border-black pb-1"
                      : "text-gray-500 hover:text-black"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Let's Talk Button */}
          <Link
            to="/contact"
            className="hidden md:inline-block rounded-full bg-black text-white px-5 py-2.5 text-sm font-medium hover:bg-gray-800 transition-colors duration-200 hover-lift"
          >
            Let's Talk
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-black p-2"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <span className="text-3xl leading-none">&times;</span>
            ) : (
              <span className="text-2xl leading-none">&#9776;</span>
            )}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 py-5">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-black"
                        : "text-gray-500 hover:text-black"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-black text-white px-5 py-3 text-sm font-medium text-center hover:bg-gray-800 transition-colors duration-200"
              >
                Let's Talk
              </Link>
            </div>
          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;
