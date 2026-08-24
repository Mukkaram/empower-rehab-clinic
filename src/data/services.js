// category: "specialized-in" | "core-expertise" | "rehabilitation-excellence"
// Each has a unique slug for detail-page routing (/services/:slug)
const services = [
  // --- Specialized In (condition overview) ---
  {
    id: "back-pain",
    slug: "back-pain",
    category: "specialized-in",
    title: "Back Pain",
    summary: "Targeted physiotherapy to relieve pain, restore mobility, and strengthen your spine for long-term relief.",
    detail:
      "Back pain can stem from poor posture, disc issues, muscle strain, or long hours at a desk. Our assessment identifies the root cause using range-of-motion testing and postural analysis, then builds a treatment plan combining manual therapy, targeted strengthening, and posture correction.",
    image: "/services/back-pain.jpg",
  },
  {
    id: "neck-pain",
    slug: "neck-pain",
    category: "specialized-in",
    title: "Neck Pain",
    summary: "Effective therapy to ease stiffness, reduce tension, and restore natural neck movement.",
    detail:
      "Chronic neck pain is often linked to screen time, sleep posture, or cervical spine conditions. We combine manual mobilization, guided stretching, and ergonomic guidance to relieve tension and restore comfortable range of motion.",
    image: "/services/neck-pain.jpg",
  },
  {
    id: "knee-pain",
    slug: "knee-pain",
    category: "specialized-in",
    title: "Knee Pain",
    summary: "Reduce pain, restore movement, and get back to daily activities with expert care.",
    detail:
      "Whether from arthritis, overuse, or injury, knee pain responds well to a structured physiotherapy plan — strengthening the muscles that support the joint, improving flexibility, and reducing load-bearing strain.",
    image: "/services/knee-pain.jpg",
  },
  {
    id: "sciatica",
    slug: "sciatica",
    category: "specialized-in",
    title: "Sciatica",
    summary: "Specialized care to relieve nerve pain, reduce inflammation, and improve lower body mobility.",
    detail:
      "Sciatica causes radiating pain along the sciatic nerve, often from a compressed disc. Our approach focuses on decompression techniques, nerve gliding exercises, and core stabilization to relieve pressure and prevent recurrence.",
    image: "/services/sciatica.jpg",
  },

  // --- Core Expertise (Focused Care) ---
  {
    id: "neck-pain-expert",
    slug: "neck-pain-expert",
    category: "core-expertise",
    title: "Neck Pain Expert",
    summary: "A neck pain expert diagnoses and treats cervical spine conditions to relieve pain, restore mobility, and improve posture through targeted therapy and care.",
    detail:
      "Our senior physiotherapists specialize in cervical spine assessment, using goniometric range-of-motion measurement to track progress session over session, tailoring manual therapy and exercise progression to your specific diagnosis.",
    image: "/services/neck-pain-expert.jpg",
  },
  {
    id: "frozen-shoulder",
    slug: "frozen-shoulder",
    category: "core-expertise",
    title: "Frozen Shoulder",
    summary: "Gentle, guided therapy to reduce stiffness, restore range of motion, and ease shoulder pain.",
    detail:
      "Frozen shoulder is treated in stages — starting with pain control and gentle mobilization, progressing to active stretching and strengthening as range of motion returns. Consistency across sessions is key to full recovery.",
    image: "/services/frozen-shoulder.jpg",
  },
  {
    id: "acl-rehab",
    slug: "acl-rehab",
    category: "core-expertise",
    title: "ACL Rehab",
    summary: "ACL rehab focuses on restoring knee stability, strength, and range of motion after ligament injury or reconstruction through progressive exercises and physiotherapy.",
    detail:
      "Our ACL rehab program follows a structured, milestone-based progression — from early swelling and pain control through to strength rebuilding, balance training, and sport-specific return-to-activity conditioning.",
    image: "/services/acl-rehab.jpg",
  },
  {
    id: "tkr-rehab",
    slug: "tkr-rehab",
    category: "core-expertise",
    title: "Total Knee Replacement (TKR) Rehab",
    summary: "Effective therapy to ease stiffness, reduce swelling, and restore natural knee movement after total knee replacement surgery.",
    detail:
      "Post-TKR rehabilitation focuses on regaining full knee extension and flexion, rebuilding quadriceps strength, and restoring a confident, pain-free walking gait through a progressive, supervised exercise program.",
    image: "/services/tkr-rehab.jpg",
  },
  {
    id: "hip-pain-management",
    slug: "hip-pain-management",
    category: "core-expertise",
    title: "Hip Pain Management",
    summary: "Hip pain management focuses on reducing pain and improving mobility through exercises, physiotherapy, and lifestyle modifications.",
    detail:
      "We assess hip mechanics, gait, and surrounding muscle strength to identify the source of pain — then combine manual therapy with a targeted strengthening and mobility program to restore comfortable movement.",
    image: "/services/hip-pain.jpg",
  },
  {
    id: "knee-pain-specialist",
    slug: "knee-pain-specialist",
    category: "core-expertise",
    title: "Knee Pain Specialist",
    summary: "A knee pain specialist diagnoses and treats knee conditions using targeted therapies, rehabilitation, and medical interventions to restore function and relieve pain.",
    detail:
      "From ligament injuries to degenerative joint conditions, our knee specialists build individualized treatment plans that combine manual therapy, targeted exercise, and progress tracking through every stage of recovery.",
    image: "/services/knee-pain-specialist.jpg",
  },
  {
    id: "back-pain-specialist",
    slug: "back-pain-specialist",
    category: "core-expertise",
    title: "Back Pain Specialist",
    summary: "A back pain specialist evaluates and treats spinal conditions to relieve pain, improve mobility, and restore functional movement through targeted care and rehabilitation.",
    detail:
      "Our back pain specialists conduct a detailed spinal assessment before building a plan combining manual therapy, core stabilization, and posture retraining aimed at long-term, not just short-term, relief.",
    image: "/services/back-pain-specialist.jpg",
  },

  // --- Rehabilitation Excellence ---
  {
    id: "frozen-shoulder-rehab",
    slug: "frozen-shoulder-rehab",
    category: "rehabilitation-excellence",
    title: "Frozen Shoulder Rehab",
    summary: "Frozen shoulder rehab focuses on relieving stiffness and restoring shoulder mobility through guided stretching, strengthening exercises, and physiotherapy.",
    detail:
      "A staged rehabilitation program addressing each phase of frozen shoulder — freezing, frozen, and thawing — with therapy intensity adjusted to match what your shoulder can tolerate at each point.",
    image: "/services/frozen-shoulder-rehab.jpg",
  },
  {
    id: "acl-reconstruction-rehab",
    slug: "acl-reconstruction-rehab",
    category: "rehabilitation-excellence",
    title: "ACL Reconstruction Rehab",
    summary: "ACL reconstruction rehab focuses on restoring knee strength, stability, and full function after surgery through a structured, progressive physiotherapy program.",
    detail:
      "Following ACL reconstruction surgery, our program guides patients through post-surgical protocols — from protecting the graft in early weeks to rebuilding strength, agility, and confidence for return to sport.",
    image: "/services/acl-reconstruction-rehab.jpg",
  },
  {
    id: "sports-injuries",
    slug: "sports-injuries",
    category: "rehabilitation-excellence",
    title: "Sports Injuries",
    summary: "Fast, focused rehabilitation to help you recover safely and return to peak performance.",
    detail:
      "Athletes need recovery plans that respect training timelines. We combine injury-specific treatment with sport-specific conditioning, so you return to training stronger and less prone to re-injury.",
    image: "/services/sports-injuries.jpg",
  },
  {
    id: "post-operative-rehabilitation",
    slug: "post-operative-rehabilitation",
    category: "rehabilitation-excellence",
    title: "Post-Operative Rehabilitation",
    summary: "Post-operative rehabilitation helps restore movement, strength, and function after surgery while promoting safe and effective recovery.",
    detail:
      "Whether recovering from orthopedic, pelvic, or general surgery, our post-operative programs are built around your surgeon's protocol, guiding safe progression from early mobilization to full functional recovery.",
    image: "/services/post-operative-rehab.jpg",
  },
];

export const categoryMeta = {
  "specialized-in": {
    title: "Specialized In",
    description: "Common conditions we treat every day, with proven, structured recovery plans.",
  },
  "core-expertise": {
    title: "Core Expertise (Focused Care)",
    description: "Focused, specialist-led care for more complex orthopedic and post-surgical conditions.",
  },
  "rehabilitation-excellence": {
    title: "Rehabilitation Excellence",
    description: "Structured, milestone-based programs for surgical recovery and return-to-activity.",
  },
};

export default services;
