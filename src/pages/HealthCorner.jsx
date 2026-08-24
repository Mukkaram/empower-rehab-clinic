import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import { getBlogPosts } from "../services/dataService";

export default function HealthCorner() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getBlogPosts().then(setPosts);
  }, []);

  return (
    <div>
      <section className="bg-clinic-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            eyebrow="Health Corner"
            title="Insights from our clinic"
            light
            description="Practical, condition-specific guidance from our physiotherapy team — written to help you understand your recovery, not just treat it."
          />
        </div>
      </section>

      <section className="bg-sand-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link to={`/health-corner/${post.slug}`} key={post.id} className="group bg-white rounded-clinic overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-mono uppercase tracking-wide text-ink-500 mb-2">
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                  <h3 className="font-display font-semibold text-clinic-900 leading-snug group-hover:text-coral-500 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-ink-700 mt-3 leading-relaxed">{post.excerpt}</p>
                  <p className="text-sm text-coral-600 font-semibold mt-4 flex items-center gap-1">
                    Read More <FiArrowRight className="text-xs" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
