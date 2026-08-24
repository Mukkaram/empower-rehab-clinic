import SectionHeading from "../components/SectionHeading";
import MapEmbed from "../components/MapEmbed";
import { mission, affiliations, clinic } from "../data/siteContent";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

const experts = [
  "Dr. Meer Shakeel Ahmad — Chief Physiotherapist",
  "Dr. Muhammad Umair Hashmi — Senior Physiotherapist",
  "Dr. Maheen Arshad — Senior Physiotherapist",
  "Dr. Noor Hamza — Junior Physiotherapist",
  "Dr. Duaa Rafique — Junior Physiotherapist",
  "Dr. Areeba Tanveer — Junior Physiotherapist",
];

export default function About() {
  return (
    <div>
      <section className="bg-clinic-900 py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow text-coral-400 mb-3">About Us</p>
            <h1 className="text-white font-display text-3xl md:text-4xl font-semibold mb-6">
              {mission.heading}
            </h1>
            <p className="text-sand-100/80 leading-relaxed">{mission.body}</p>
          </div>
          <div className="aspect-[4/3] rounded-clinic overflow-hidden shadow-xl">
            <img
              src="/about/dr-erc.png"
              alt="Empower Rehab Clinic"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-sand-100 py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <SectionHeading align="left" eyebrow="Our Experts" title="A team you can trust" />
            <ul className="mt-8 space-y-3">
              {experts.map((e) => (
                <li key={e} className="text-ink-700 border-b border-clinic-900/10 pb-3">
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Where Are We" title="Affiliations across Lahore" />
            <ul className="mt-8 space-y-3">
              {affiliations.map((a) => (
                <li key={a.place} className="text-ink-700 border-b border-clinic-900/10 pb-3">
                  <span className="font-semibold text-clinic-900">{a.role}</span> — {a.place}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <SectionHeading align="left" eyebrow="Get In Touch" title="Visit or reach out" />
            <div className="mt-8 space-y-4">
              <a href={`tel:${clinic.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-ink-700 hover:text-coral-500 transition-colors">
                <span className="w-10 h-10 rounded-full bg-clinic-900 text-white flex items-center justify-center shrink-0"><FiPhone /></span>
                {clinic.phone}
              </a>
              <a href={`mailto:${clinic.email}`} className="flex items-center gap-3 text-ink-700 hover:text-coral-500 transition-colors">
                <span className="w-10 h-10 rounded-full bg-clinic-900 text-white flex items-center justify-center shrink-0"><FiMail /></span>
                {clinic.email}
              </a>
              <div className="flex items-start gap-3 text-ink-700">
                <span className="w-10 h-10 rounded-full bg-clinic-900 text-white flex items-center justify-center shrink-0"><FiMapPin /></span>
                {clinic.address}
              </div>
            </div>
          </div>
          <MapEmbed height="320px" />
        </div>
      </section>
    </div>
  );
}
