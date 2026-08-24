import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaTiktok } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { clinic, affiliations } from "../data/siteContent";
import GoniometerArc from "./GoniometerArc";

const socialIcons = [
  { icon: FaFacebookF, href: clinic.social.facebook, label: "Facebook" },
  { icon: FaLinkedinIn, href: clinic.social.linkedin, label: "LinkedIn" },
  { icon: FaYoutube, href: clinic.social.youtube, label: "YouTube" },
  { icon: FaTiktok, href: clinic.social.tiktok, label: "TikTok" },
];

export default function Footer() {
  return (
    <footer className="bg-clinic-950 text-sand-100">
      <div className="max-w-6xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Link to="/" className="flex items-center gap-2">
            <img
              src="/public/footer-logo.png"
              alt={clinic.name}
              className="w-48 h-24 object-fill"
            />
          </Link>
          </div>
          <p className="text-sm text-sand-100/70 leading-relaxed">{clinic.footerContent}</p>
          <div className="flex gap-3 mt-5">
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-clinic-800 flex items-center justify-center hover:bg-coral-500 transition-colors"
              >
                <Icon className="text-sm" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-white text-base mb-4">Get In Touch</h4>
          <ul className="space-y-3 text-sm text-sand-100/80">
            <li className="flex gap-2">
              <FiMapPin className="mt-0.5 shrink-0 text-coral-400" /> {clinic.address}
            </li>
            <li className="flex gap-2">
              <FiPhone className="mt-0.5 shrink-0 text-coral-400" />
              <a href={`tel:${clinic.phone.replace(/\s/g, "")}`}>{clinic.phone}</a>
            </li>
            <li className="flex gap-2">
              <FiMail className="mt-0.5 shrink-0 text-coral-400" />
              <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
            </li>
          </ul>
          <h4 className="font-display text-white text-base mt-6 mb-2">Clinic Hours</h4>
          {clinic.hours.map((h) => (
            <p key={h.days} className="text-sm text-sand-100/80">
              {h.days}: {h.time}
            </p>
          ))}
        </div>

        <div>
          <h4 className="font-display text-white text-base mb-4">Affiliations</h4>
          <ul className="space-y-2 text-sm text-sand-100/80">
            {affiliations.map((a) => (
              <li key={a.place}>
                <span className="text-sand-100">{a.role}</span> — {a.place}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-clinic-800">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sand-100/60">
          <p>&copy; {new Date().getFullYear()} {clinic.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/services" className="hover:text-coral-400">Services</Link>
            <Link to="/health-corner" className="hover:text-coral-400">Health Corner</Link>
            <GoniometerArc className="w-8 h-5" color="#55C3CC" />
          </div>
        </div>
      </div>
    </footer>
  );
}
