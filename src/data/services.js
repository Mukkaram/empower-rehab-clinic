// category: "specialized-in" | "core-expertise" | "rehabilitation-excellence"
// Each has a unique slug for detail-page routing (/services/:slug)
const services = [
  // --- Electrotherapy ---
  {
    id: "electrotherapy",
    slug: "electrotherapy",
    category: "specialized-in",
    title: "Electrotherapy Services",
    summary: "Advanced electrotherapy techniques for pain relief, muscle stimulation, and accelerated tissue healing.",
    detail:
      "Electrotherapy uses electrical energy for therapeutic purposes including pain management, muscle re-education, and tissue repair. Our services include TENS, IFT, ultrasound therapy, and neuromuscular electrical stimulation (NMES) tailored to your specific condition.",
    image: "/services/post-operative-rehab.jpg",
  },

  // --- Rehabilitation ---
  {
    id: "rehabilitation",
    slug: "rehabilitation-services",
    category: "specialized-in",
    title: "Rehabilitation Services",
    summary: "Comprehensive rehabilitation programs designed to restore function and improve quality of life.",
    detail:
      "Our rehabilitation services address a wide range of conditions including post-surgical recovery, neurological conditions, and chronic pain. We create personalized treatment plans combining physical therapy, exercise, and patient education to help you regain independence.",
    image: "/services/post-operative-rehab.jpg",
  },

  // --- Physiotherapy ---
  {
    id: "physiotherapy",
    slug: "physiotherapy",
    category: "core-expertise",
    title: "Physiotherapy Services",
    summary: "Expert physiotherapy to relieve pain, restore movement, and rebuild strength for lasting wellness.",
    detail:
      "Our physiotherapy services address musculoskeletal conditions, sports injuries, and movement disorders. Using evidence-based techniques like manual therapy, therapeutic exercise, and patient education, we help you achieve your recovery goals.",
    image: "/services/post-operative-rehab.jpg",
  },

  // --- Occupational Therapy ---
  {
    id: "occupational-therapy",
    slug: "occupational-therapy",
    category: "core-expertise",
    title: "Occupational Therapy",
    summary: "Occupational therapy helps you regain independence in daily activities through personalized interventions and support.",
    detail:
      "Our occupational therapists work with you to overcome physical, cognitive, or sensory challenges that affect daily life. We focus on adapting tasks, modifying environments, and building skills for meaningful participation in work, home, and community life.",
    image: "/services/post-operative-rehab.jpg",
  },

  // --- Speech Therapy ---
  {
    id: "speech-therapy",
    slug: "speech-therapy",
    category: "rehabilitation-excellence",
    title: "Speech Therapy",
    summary: "Speech therapy helps children and adults overcome communication and swallowing challenges with professional care.",
    detail:
      "Our speech and language pathologists assess and treat speech disorders, language delays, voice issues, and swallowing difficulties. We provide individualized therapy to improve communication skills, cognitive-linguistic function, and feeding safety.",
    image: "/services/post-operative-rehab.jpg",
  },

  // --- Special Education ---
  {
    id: "special-education",
    slug: "special-education",
    category: "specialized-in",
    title: "Special Education In Lahore",
    summary: "Tailored educational support for children with special needs to reach their full potential.",
    detail:
      "Our special education program provides individualized instruction and support for children with learning disabilities, developmental delays, and neurodevelopmental conditions. We use evidence-based teaching strategies and assistive technologies to enhance learning outcomes.",
    image: "/services/post-operative-rehab.jpg",
  },

  // --- Behavioural Therapy ---
  {
    id: "behavioural-therapy",
    slug: "behavioural-therapy",
    category: "rehabilitation-excellence",
    title: "Behavioural Therapy",
    summary: "Behavioural therapy supports positive behavior change and emotional well-being for children and adults.",
    detail:
      "Our behavioural therapists use evidence-based approaches including Applied Behavior Analysis (ABA), cognitive-behavioral strategies, and positive behavior support to address challenging behaviors, develop life skills, and improve social-emotional well-being.",
    image: "/services/post-operative-rehab.jpg",
  },

  // --- Sensory Therapy ---
  {
    id: "sensory-therapy",
    slug: "sensory-therapy",
    category: "core-expertise",
    title: "Sensory Therapy",
    summary: "Sensory therapy helps children regulate their responses to sensory input for improved focus and daily functioning.",
    detail:
      "Our sensory therapy program supports individuals with sensory processing difficulties. Using sensory integration techniques, we help regulate responses to touch, sound, movement, and visual input — improving attention, behavior, and participation in daily activities.",
    image: "/services/post-operative-rehab.jpg",
  },

  // --- Special Children School ---
  {
    id: "special-children-school",
    slug: "special-children-school",
    category: "specialized-in",
    title: "Special Children School",
    summary: "A nurturing educational environment for special children, combining therapy and learning under one roof.",
    detail:
      "Our special children school provides a supportive, inclusive environment where education and therapy work together. We offer individualized education plans, therapy integration, and small class sizes to help each child thrive academically, socially, and emotionally.",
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
