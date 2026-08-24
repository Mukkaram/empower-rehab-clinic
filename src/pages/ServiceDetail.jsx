import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowLeft } from "react-icons/fi";
import GoniometerArc from "../components/GoniometerArc";
import ServiceCard from "../components/ServiceCard";
import { getServiceBySlug, getServices } from "../services/dataService";
import { categoryMeta } from "../data/services";
import { clinic } from "../data/siteContent";

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(undefined);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    let active = true;
    setService(undefined);
    getServiceBySlug(slug).then((data) => {
      if (!active) return;
      setService(data);
      if (data) {
        getServices().then((all) =>
          setRelated(all.filter((s) => s.category === data.category && s.slug !== slug).slice(0, 3))
        );
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (service === undefined) {
    return <div className="max-w-6xl mx-auto px-4 py-24 text-center text-ink-500">Loading…</div>;
  }

  if (service === null) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-clinic-900 mb-4">Service not found</h1>
        <button onClick={() => navigate("/services")} className="text-coral-500 font-semibold">
          &larr; Back to all services
        </button>
      </div>
    );
  }

  const waMessage = `Hi, I'd like to book an appointment for ${service.title}.`;
  const waHref = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div>
      <section className="bg-clinic-900 relative overflow-hidden">
        <GoniometerArc className="absolute -right-8 -bottom-10 w-72 h-40 opacity-20" color="#55C3CC" />
        <div className="max-w-6xl mx-auto px-4 py-14 relative">
          <Link to="/services" className="inline-flex items-center gap-2 text-sand-100/70 hover:text-coral-400 text-sm mb-6 transition-colors">
            <FiArrowLeft /> All Services
          </Link>
          <p className="eyebrow text-coral-400 mb-3">{categoryMeta[service.category]?.title}</p>
          <h1 className="text-white font-display text-3xl md:text-4xl font-semibold max-w-2xl">
            {service.title}
          </h1>
        </div>
      </section>

      <section className="bg-sand-50 py-14">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
          <div className="rounded-clinic overflow-hidden shadow-lg">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-lg text-ink-700 leading-relaxed mb-6">{service.summary}</p>
            <p className="text-base text-ink-700 leading-relaxed">{service.detail}</p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link
                to="/contact"
                className="bg-coral-500 hover:bg-coral-600 text-white text-center font-semibold px-6 py-3 rounded-full transition-colors"
              >
                Book Now
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] hover:brightness-95 text-white text-center font-semibold px-6 py-3 rounded-full flex items-center justify-center gap-2 transition-all"
              >
                <FaWhatsapp /> WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-clinic-900 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="font-display text-2xl font-semibold text-white mb-8">
              More in {categoryMeta[service.category]?.title}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
