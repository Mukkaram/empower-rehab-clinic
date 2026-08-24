import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { getBlogPostBySlug, getServiceBySlug } from "../services/dataService";
import { clinic } from "../data/siteContent";

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(undefined);
  const [relatedService, setRelatedService] = useState(null);

  useEffect(() => {
    let active = true;
    setPost(undefined);
    getBlogPostBySlug(slug).then((data) => {
      if (!active) return;
      setPost(data);
      if (data?.relatedService) {
        getServiceBySlug(data.relatedService).then((s) => active && setRelatedService(s));
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (post === undefined) {
    return <div className="max-w-3xl mx-auto px-4 py-24 text-center text-ink-500">Loading…</div>;
  }

  if (post === null) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-clinic-900 mb-4">Article not found</h1>
        <button onClick={() => navigate("/health-corner")} className="text-coral-500 font-semibold">
          &larr; Back to Health Corner
        </button>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-clinic-900 py-14">
        <div className="max-w-3xl mx-auto px-4">
          <Link to="/health-corner" className="inline-flex items-center gap-2 text-sand-100/70 hover:text-coral-400 text-sm mb-6 transition-colors">
            <FiArrowLeft /> Health Corner
          </Link>
          <p className="eyebrow text-coral-400 mb-3">
            {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            {" · "}{post.author}
          </p>
          <h1 className="text-white font-display text-3xl md:text-4xl font-semibold leading-tight">
            {post.title}
          </h1>
        </div>
      </section>

      <section className="bg-sand-50 py-14">
        <div className="max-w-3xl mx-auto px-4">
          <div className="aspect-[16/9] rounded-clinic overflow-hidden shadow-lg mb-10">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>
          <p className="text-lg text-ink-700 leading-relaxed mb-6 font-medium">{post.excerpt}</p>
          <p className="text-base text-ink-700 leading-relaxed">{post.body}</p>

          <div className="mt-12 bg-clinic-900 rounded-clinic p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-white text-lg font-semibold">
                Think this applies to you?
              </h3>
              <p className="text-sand-100/70 text-sm mt-1">
                Talk to our team about a personalized recovery plan.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              {relatedService && (
                <Link
                  to={`/services/${relatedService.slug}`}
                  className="bg-white text-clinic-900 text-sm font-semibold px-5 py-2.5 rounded-full whitespace-nowrap"
                >
                  View Service
                </Link>
              )}
              <a
                href={`https://wa.me/${clinic.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] text-white text-sm font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 whitespace-nowrap"
              >
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
