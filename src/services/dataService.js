// -----------------------------------------------------------------------
// DATA SERVICE — the single seam between UI components and content.
//
// Right now every function resolves local JS data, wrapped in a Promise
// so components already consume it the way they would a real fetch()
// call (via useEffect + loading state). When the backend is ready,
// only the *body* of these functions changes to call the API —
// no component code needs to change.
//
//   Example future version:
//   export const getServices = () =>
//     fetch("/api/services").then((res) => res.json());
// -----------------------------------------------------------------------

import servicesData from "../data/services.js";
import teamData from "../data/team.js";
import reviewsData from "../data/reviews.js";
import blogPostsData from "../data/blogPosts.js";

const simulateNetwork = (data, delay = 150) =>
  new Promise((resolve) => setTimeout(() => resolve(data), delay));

export const getServices = () => simulateNetwork(servicesData);

export const getServiceBySlug = (slug) =>
  simulateNetwork(servicesData.find((s) => s.slug === slug) || null);

export const getTeam = () => simulateNetwork(teamData);

export const getReviews = () => simulateNetwork(reviewsData);

export const getBlogPosts = () => simulateNetwork(blogPostsData);

export const getBlogPostBySlug = (slug) =>
  simulateNetwork(blogPostsData.find((b) => b.slug === slug) || null);

// Appointment form submission — currently no-op/console, swap the body
// for a real POST to /api/appointments (or keep Formspree) once ready.
export const submitAppointment = async (formData) => {
  // Formspree integration point:
  // const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
  //   method: "POST",
  //   headers: { Accept: "application/json" },
  //   body: JSON.stringify(formData),
  // });
  // return res.ok;
  console.log("Appointment submitted (frontend-only mode):", formData);
  return simulateNetwork(true, 400);
};
