import HealthcareIcon from "../../../HealthcareIcon";
import GoniometerArc from "./GoniometerArc";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  iconName="",
  align = "center",
  light = false,
}) {
  const isCenter = align === "center";
  return (
    <div className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`eyebrow mb-3 ${light ? "text-coral-400" : ""}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl md:text-4xl font-semibold leading-tight ${
          light ? "text-white" : "text-clinic-900"
        }`}
      >
        {title}
      </h2>
      {/* <GoniometerArc
        className={`w-16 h-9 mt-4 ${isCenter ? "mx-auto" : ""}`}
        color={light ? "#55C3CC" : "#149EAE"}
      /> */}
      <HealthcareIcon
      name={iconName}
      className={`w-16 h-9 mt-4 ${isCenter ? "mx-auto" : ""}`}
      color={light ? "#55C3CC" : "#149EAE"}
      strokeWidth="1"
      />
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-sand-100/80" : "text-ink-700"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
