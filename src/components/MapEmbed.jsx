import { FiMapPin, FiExternalLink } from "react-icons/fi";
import { clinic } from "../data/siteContent";

export default function MapEmbed({ height = "360px" }) {
  return (
    <div className="rounded-clinic overflow-hidden shadow-md border border-clinic-900/10">
      <iframe
        title="Empower Rehab Clinic"
        src={clinic.mapEmbedSrc}
        width="100%"
        height={height}
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="bg-clinic-900 text-sand-100 px-5 py-4 flex items-center justify-between gap-3">
        <p className="text-sm flex items-start gap-2">
          <FiMapPin className="mt-0.5 shrink-0 text-coral-400" />
          {clinic.address}
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.address)}`}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-xs font-semibold uppercase tracking-wide flex items-center gap-1 text-coral-400 hover:text-coral-300"
        >
          Directions <FiExternalLink />
        </a>
      </div>
    </div>
  );
}
