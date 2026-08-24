import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { clinic } from "../data/siteContent";

export default function ServiceCard({ service }) {
  const waMessage = `Hi, I'd like to book an appointment for ${service.title}.`;
  const waHref = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="bg-clinic-900 rounded-clinic overflow-hidden shadow-md hover:shadow-xl transition-shadow flex flex-col h-full">
      <Link to={`/services/${service.slug}`} className="block aspect-[4/3] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <Link to={`/services/${service.slug}`}>
          <h3 className="font-display text-xl font-semibold text-white mb-2">
            {service.title}
          </h3>
        </Link>
        <p className="text-sand-100/80 text-sm leading-relaxed flex-1">
          {service.summary}
        </p>
        <div className="flex flex-col gap-2.5 mt-5">
          <Link
            to="/contact"
            className="bg-white text-clinic-900 text-center text-sm font-semibold uppercase tracking-wide py-2.5 rounded-full hover:bg-sand-100 transition-colors"
          >
            Book Now
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] text-white text-center text-sm font-semibold uppercase tracking-wide py-2.5 rounded-full flex items-center justify-center gap-2 hover:brightness-95 transition-all"
          >
            <FaWhatsapp /> WhatsApp Now
          </a>
        </div>
      </div>
    </div>
  );
}
