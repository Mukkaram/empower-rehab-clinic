import { useEffect, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { getServices } from "../services/dataService";
import { categoryMeta } from "../data/services";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  const categories = Object.keys(categoryMeta);

  return (
    <div>
      <section className="bg-clinic-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            eyebrow="Our Services"
            title="Specialized care for every stage of recovery"
            light
            description="From common everyday pain to structured post-surgical rehabilitation — explore the full range of care at Empower Rehab Clinic."
          />
        </div>
      </section>

      {categories.map((cat, i) => {
        const items = services.filter((s) => s.category === cat);
        const bg = i % 2 === 0 ? "bg-sand-50" : "bg-sand-100";
        return (
          <section key={cat} className={`${bg} py-16`}>
            <div className="max-w-6xl mx-auto px-4">
              <SectionHeading
                eyebrow="Service Category"
                title={categoryMeta[cat].title}
                description={categoryMeta[cat].description}
              />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                {items.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
