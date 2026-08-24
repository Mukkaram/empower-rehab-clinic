import { FaWhatsapp } from "react-icons/fa";
import { clinic } from "../data/siteContent";

export default function WhatsAppWidget({ message = "Hi, I'd like to book a physiotherapy appointment." }) {
  const href = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-[#25D366] text-white pl-3.5 pr-4 py-3 rounded-full shadow-xl hover:scale-105 transition-transform group"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="text-xl" />
      <span className="text-sm font-medium hidden sm:inline">Hi, how can we help?</span>
    </a>
  );
}
