import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function ReviewCarousel({ reviews }) {
  const [index, setIndex] = useState(0);
  if (!reviews?.length) return null;
  const review = reviews[index];

  const go = (dir) => {
    setIndex((prev) => (prev + dir + reviews.length) % reviews.length);
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-sand-100 rounded-clinic p-8 min-h-[280px] flex flex-col">
        <div className="w-14 h-14 rounded-full bg-clinic-900 text-white flex items-center justify-center font-display text-lg mb-4">
          {review.name.charAt(0)}
        </div>
        <h4 className="font-display text-lg font-semibold text-clinic-900">
          {review.name}
        </h4>
        <div className="flex gap-1 my-2 text-gold-500 text-sm">
          {Array.from({ length: review.rating }).map((_, i) => (
            <FaStar key={i} />
          ))}
        </div>
        <p className="text-ink-700 text-sm leading-relaxed">{review.text}</p>
      </div>

      <div className="flex items-center justify-center gap-6 mt-6">
        <button
          onClick={() => go(-1)}
          aria-label="Previous review"
          className="w-9 h-9 rounded-full border border-clinic-900/20 flex items-center justify-center hover:bg-clinic-900 hover:text-white transition-colors"
        >
          <FiChevronLeft />
        </button>
        <div className="flex gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === index ? "bg-coral-500" : "bg-clinic-900/20"
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => go(1)}
          aria-label="Next review"
          className="w-9 h-9 rounded-full border border-clinic-900/20 flex items-center justify-center hover:bg-clinic-900 hover:text-white transition-colors"
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}
