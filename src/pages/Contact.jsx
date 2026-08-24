import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import MapEmbed from "../components/MapEmbed";
import { clinic } from "../data/siteContent";
import { submitAppointment } from "../services/dataService";
import { FiPhone, FiMail, FiClock } from "react-icons/fi";

const initialForm = { name: "", phone: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await submitAppointment(form);
      setStatus("sent");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <section className="bg-clinic-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            eyebrow="Contact"
            title="Book your appointment"
            light
            description="Reach out by phone, WhatsApp, or the form below — our team responds during clinic hours."
          />
        </div>
      </section>

      <section className="bg-sand-50 py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl font-semibold text-clinic-900 mb-6">Get In Touch</h2>
            <div className="space-y-5">
              <a href={`tel:${clinic.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-ink-700 hover:text-coral-500 transition-colors">
                <span className="w-10 h-10 rounded-full bg-clinic-900 text-white flex items-center justify-center shrink-0"><FiPhone /></span>
                {clinic.phone}
              </a>
              <a href={`mailto:${clinic.email}`} className="flex items-center gap-3 text-ink-700 hover:text-coral-500 transition-colors">
                <span className="w-10 h-10 rounded-full bg-clinic-900 text-white flex items-center justify-center shrink-0"><FiMail /></span>
                {clinic.email}
              </a>
              <div className="flex items-start gap-3 text-ink-700">
                <span className="w-10 h-10 rounded-full bg-clinic-900 text-white flex items-center justify-center shrink-0 mt-0.5"><FiClock /></span>
                <div>
                  {clinic.hours.map((h) => (
                    <p key={h.days}>{h.days}: {h.time}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10">
              <MapEmbed height="280px" />
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-clinic-900 mb-6">Book Your Appointment Now</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-clinic-900/15 bg-white focus:border-coral-500 outline-none transition-colors"
              />
              <input
                type="tel"
                name="phone"
                required
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-clinic-900/15 bg-white focus:border-coral-500 outline-none transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-clinic-900/15 bg-white focus:border-coral-500 outline-none transition-colors"
              />
              <textarea
                name="message"
                rows={4}
                placeholder="Message"
                value={form.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-clinic-900/15 bg-white focus:border-coral-500 outline-none transition-colors resize-none"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="bg-coral-500 hover:bg-coral-600 disabled:opacity-60 text-white font-semibold px-8 py-3 rounded-full transition-colors"
              >
                {status === "sending" ? "Sending…" : "Submit"}
              </button>
              {status === "sent" && (
                <p className="text-sm text-clinic-700 font-medium">
                  Thanks — we've received your request and will reach out shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-coral-600 font-medium">
                  Something went wrong. Please try WhatsApp or call us directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
