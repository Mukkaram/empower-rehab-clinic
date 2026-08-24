import { credentials } from "../data/siteContent";
// Each record is shaped like a future DB row (id, fields) so this
// can migrate to a `team` table with no structural change later.
const team = [
  {
    id: "meer-shakeel",
    name: "Dr. Meer Shakeel Ahmad",
    title: "Chief Physiotherapist",
    tier: "chief",
    photo: "/team/meer-shakeel.png",
    bio: `Founder of \"Empower Rehab Clinic\", with over {credentials.experience} of experience treating orthopedic, neuro, and post-surgical patients across Lahore.`,
    roles: [
      "Clinical Supervisor — Ghurki Trust & Teaching Hospital",
      "Head of Department — Punjab Medical Centre",
    ],
  },
  {
    id: "maheen-arshad",
    name: "Dr. Maheen Arshad",
    title: "Senior Physiotherapist",
    tier: "senior",
    photo: "/team/maheen-arshad.png",
    bio: "Focuses on women's health physiotherapy and neuro rehabilitation, working closely with patients on long-term mobility plans.",
    roles: ["Visiting Physiotherapist — Niazi Hospital (Indoor)"],
  },
  {
    id: "umair-hashmi",
    name: "Dr. Muhammad Umair Hashmi",
    title: "Senior Physiotherapist",
    tier: "senior",
    photo: "/team/umair-hashmi.png",
    bio: "Specializes in sports injury rehabilitation and post-operative recovery, with a strength-and-conditioning background.",
    roles: ["Visiting Physiotherapist — Akram Medical Complex"],
  },
  {
    id: "noor-hamza",
    name: "Dr. Noor Hamza",
    title: "Junior Physiotherapist",
    tier: "junior",
    photo: "/team/noor-hamza.png",
    bio: "Supports orthopedic and geriatric rehabilitation programs, with a focus on pain management and mobility exercises.",
    roles: ["Visiting Physiotherapist — Ammar Hospital (Indoor)"],
  },
  {
    id: "duaa-rafique",
    name: "Dr. Duaa Rafique",
    title: "Junior Physiotherapist",
    tier: "junior",
    photo: "/team/duaa-rafique.png",
    bio: "Works with patients on home rehabilitation programs and pediatric physiotherapy cases.",
    roles: [],
  },
  {
    id: "areeba-tanveer",
    name: "Dr. Areeba Tanveer",
    title: "Junior Physiotherapist",
    tier: "junior",
    photo: "/team/areeba-tanveer.png",
    bio: "Assists with sports injury and post-operative rehabilitation, supporting patients through structured recovery plans.",
    roles: [],
  },
];

export default team;
