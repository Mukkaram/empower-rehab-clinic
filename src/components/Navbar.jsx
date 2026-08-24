import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { clinic } from "../data/siteContent";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/team", label: "Team" },
  { to: "/health-corner", label: "Health Corner" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="bg-clinic-950 text-sand-50 text-sm">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between py-1.5">
          <a
            href={`tel:${clinic.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-1.5 hover:text-coral-400 transition-colors"
          >
            <FiPhone className="text-xs" /> {clinic.phone}
          </a>
          <a
            href={`https://wa.me/${clinic.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-coral-400 transition-colors"
          >
            <FaWhatsapp className="text-sm" /> WhatsApp Us
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-clinic-900 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/public/logo.png"
              alt="Empower Rehab Clinic"
              className="w-16 h-16 object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive ? "text-coral-400" : "text-sand-100 hover:text-coral-400"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="bg-coral-500 hover:bg-coral-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
            >
              Book Appointment
            </Link>
          </nav>

          <button
            className="lg:hidden text-white text-2xl"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {open && (
          <nav className="lg:hidden bg-clinic-900 border-t border-clinic-800 px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium ${isActive ? "text-coral-400" : "text-sand-100"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="bg-coral-500 text-white text-sm font-semibold px-4 py-2.5 rounded-full text-center"
            >
              Book Appointment
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
