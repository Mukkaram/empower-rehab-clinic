import { useEffect, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { getTeam } from "../services/dataService";

const tierLabel = {
  chief: "Leadership",
  senior: "Senior Team",
  junior: "Junior Team",
};

export default function Team() {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    getTeam().then(setTeam);
  }, []);

  const tiers = ["chief", "senior", "junior"];

  return (
    <div>
      <section className="bg-clinic-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            eyebrow="Our Team"
            title="The physiotherapists behind your recovery"
            light
            description="A team of licensed, experienced physiotherapists across orthopedic, neuro, sports, and post-operative rehabilitation."
          />
        </div>
      </section>

      {tiers.map((tier, i) => {
        const members = team.filter((m) => m.tier === tier);
        if (!members.length) return null;
        return (
          <section key={tier} className={i % 2 === 0 ? "bg-sand-50 py-16" : "bg-sand-100 py-16"}>
            <div className="max-w-6xl mx-auto px-4">
              <p className="eyebrow mb-8">{tierLabel[tier]}</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {members.map((member) => (
                  <div key={member.id} className="bg-white rounded-clinic overflow-hidden shadow-md">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="w-full h-full object-fill"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-lg font-semibold text-clinic-900">
                        {member.name}
                      </h3>
                      <p className="text-xs font-mono uppercase tracking-wide text-coral-600 mt-1 mb-3">
                        {member.title}
                      </p>
                      <p className="text-sm text-ink-700 leading-relaxed">{member.bio}</p>
                      {member.roles.length > 0 && (
                        <ul className="mt-4 space-y-1">
                          {member.roles.map((role) => (
                            <li key={role} className="text-xs text-ink-500">
                              &bull; {role}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
