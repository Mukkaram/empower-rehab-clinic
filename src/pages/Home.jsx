import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import ReviewCarousel from "../components/ReviewCarousel";
import FAQAccordion from "../components/FAQAccordion";
import MapEmbed from "../components/MapEmbed";
import HealthcareIcon from "../components/HealthcareIcon";
import GoniometerArc from "../components/GoniometerArc";
import {
  getServices,
  getTeam,
  getReviews,
  getBlogPosts,
} from "../services/dataService";
import { clinic, credentials, recoveryProcess, whyChooseUs, faqs,features } from "../data/siteContent";
export default function Home() {
  const [services, setServices] = useState([]);
  const [team, setTeam] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getServices().then((data) => setServices(data.slice(0, 3)));
    getTeam().then((data) => setTeam(data.slice(0, 4)));
    getReviews().then(setReviews);
    getBlogPosts().then((data) => setPosts(data.slice(0, 3)));
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-clinic-900 overflow-hidden">
        {/* <GoniometerArc
          className="absolute -right-10 -bottom-16 w-[420px] h-[230px] opacity-20"
          color="#55C3CC"
        /> */}
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-16 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <p className="eyebrow text-coral-400 mb-4">Lahore's Trusted Physiotherapy Clinic</p>
            <h1 className="text-white font-display text-4xl md:text-5xl font-semibold leading-[1.1]">
              Precision care, <br /> for pain-free movement.
            </h1>
            <p className="text-sand-100/80 mt-6 text-base md:text-lg leading-relaxed max-w-md">
              {credentials.experience} of hands-on expertise in orthopedic, neuro, and
              post-surgical rehabilitation — built around your recovery, not
              a one-size-fits-all plan.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/contact"
                className="bg-coral-500 hover:bg-coral-600 text-white font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-2"
              >
                Book Appointment <FiArrowRight />
              </Link>
              <a
                href={`https://wa.me/${clinic.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] hover:brightness-95 text-white font-semibold px-6 py-3 rounded-full transition-all flex items-center gap-2"
              >
                <FaWhatsapp /> WhatsApp Us
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-clinic overflow-hidden shadow-2xl">
              <img
                src="/hero/doctor-patient.png"
                alt="Physiotherapist treating a patient at Empower Rehab Clinic"
                className="w-full h-full object-fill"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl px-5 py-4 hidden sm:block">
              <p className="font-display text-2xl font-semibold text-clinic-900">{credentials.experience}</p>
              <p className="text-xs text-ink-500 uppercase tracking-wide font-mono">Clinical Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-sand-100 py-16">
      {(() => {
        const whyChooseUsFeature = features.find(f => f.id === "whyChooseUs");
        return (
          <div className="max-w-6xl mx-auto px-4">
            <SectionHeading 
              eyebrow={whyChooseUsFeature?.eyebrow} 
              title={whyChooseUsFeature?.main_title} 
              iconName={whyChooseUsFeature?.iconName}
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {whyChooseUsFeature?.content?.map((item) => (
                <div key={item.title} className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="font-display font-semibold text-clinic-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-ink-700 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
      </section>

      {/* RECOVERY PROCESS */}
      <section className="bg-clinic-950 py-16">
        {(() => {
        const precisionRecoveryFeature = features.find(f => f.id === "recoveryProcess");
        return (
          <div className="max-w-6xl mx-auto px-4">
            <SectionHeading
              eyebrow={precisionRecoveryFeature?.eyebrow}
              title={precisionRecoveryFeature?.main_title}
              iconName={precisionRecoveryFeature?.iconName}
              light
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {precisionRecoveryFeature?.content?.map((step) => (
                <div key={step.step} className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-clinic-600 border border-clinic-700 flex items-center justify-center mb-4">
                    <HealthcareIcon
                    name={step.step}
                    className="w-8 h-5"
                    color="#149EAE"
                    strokeWidth="1.5"
                    />
                  </div>
                  <p className="eyebrow text-coral-400 mb-1">{step.step}</p>
                  <h3 className="font-display text-white font-semibold mb-2">{step.label}</h3>
                  <p className="text-sm text-sand-100/70 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
      </section>

      {/* FEATURED SERVICES */}
      <section className="bg-clinic-900 py-16">
      {(() => {
        const ourSpecialtiesFeature = features.find(f => f.id === "services");
        return (
          <div className="max-w-6xl mx-auto px-4">
            <SectionHeading
              eyebrow={ourSpecialtiesFeature?.eyebrow}
              title={ourSpecialtiesFeature?.main_title}
              iconName={ourSpecialtiesFeature?.iconName}
              light
              description={ourSpecialtiesFeature?.description}
            />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {services.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-sand-100/30 text-sand-100 hover:border-coral-400 hover:text-coral-400 font-semibold px-6 py-3 rounded-full transition-colors"
            >
              View All Services <FiArrowRight />
            </Link>
          </div>
          </div>
        );
      })()}
      </section>

      {/* TEAM PREVIEW */}
      <section className="bg-sand-50 py-16">
        {(() => {
          const ourTeamFeature = features.find(f => f.id === "team");
          return (
            <div className="max-w-6xl mx-auto px-4">
              <SectionHeading 
                eyebrow={ourTeamFeature?.eyebrow} 
                title={ourTeamFeature?.main_title}
                iconName={ourTeamFeature?.iconName}
              />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                {team.map((member) => (
                  <Link
                    to="/team"
                    key={member.id}
                    className="text-center group"
                  >
                    <div className="aspect-square rounded-full overflow-hidden mb-4 shadow-md">
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h4 className="font-display font-semibold text-clinic-900 text-sm">{member.name}</h4>
                    <p className="text-xs text-ink-500 font-mono uppercase tracking-wide mt-1">{member.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}

      </section>

      {/* REVIEWS */}
      <section className="bg-sage-200 py-16">
        {(() => {
          const patientStoriesFeature = features.find(f => f.id === "reviews");
          return (
            <div className="max-w-6xl mx-auto px-4">
              <SectionHeading 
                eyebrow={patientStoriesFeature?.eyebrow} 
                title={patientStoriesFeature?.main_title} 
                iconName={patientStoriesFeature?.iconName} 
              />
              <div className="mt-12">
                <ReviewCarousel reviews={reviews} />
              </div>
            </div>
          );
        })()}
      </section>

      {/* BLOG PREVIEW */}
      <section className="bg-sand-50 py-16">
        {(() => {
          const healthCornerFeature = features.find(f => f.id === "blogPosts");
          return (
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <SectionHeading
                  align="left"
                  eyebrow={healthCornerFeature?.eyebrow}
                  title={healthCornerFeature?.main_title}
                  iconName={healthCornerFeature?.iconName}
                />
                <Link
                  to="/health-corner"
                  className="inline-flex items-center gap-2 shrink-0 text-clinic-900 font-semibold hover:text-coral-500 transition-colors"
                >
                  View All Articles <FiArrowRight />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <Link to={`/health-corner/${post.slug}`} key={post.id} className="group">
                    <div className="aspect-[4/3] rounded-clinic overflow-hidden mb-4">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="font-display font-semibold text-clinic-900 leading-snug group-hover:text-coral-500 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-ink-700 mt-2 flex items-center gap-1">
                      Read More <FiArrowRight className="text-xs" />
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}  
      </section>

      {/* FAQ */}
      <section className="bg-sand-100 py-16">
      {(() => {
        const questionsFeature = features.find(f => f.id === "faqs");
        return (
          <div className="max-w-6xl mx-auto px-4">
            <SectionHeading
              eyebrow={questionsFeature?.eyebrow}
              title={questionsFeature?.main_title}
              description={questionsFeature?.description}
              iconName={questionsFeature?.iconName}
            />
            <div className="mt-12">
              <FAQAccordion faqs={faqs} />
            </div>
          </div>
        );
      })()}
      </section>

      {/* MAP */}
      <section className="bg-sand-50 py-16">
        {(() => {
          const visitUsFeature = features.find(f => f.id === "location");
          return (
            <div className="max-w-6xl mx-auto px-4">
              <SectionHeading 
                eyebrow={visitUsFeature?.eyebrow} 
                title={visitUsFeature?.main_title} 
                iconName={visitUsFeature?.iconName} 
              />
              <div className="mt-12">
                <MapEmbed />
              </div>
            </div>
          );
        })()}
      </section>
    </div>
  );
}
