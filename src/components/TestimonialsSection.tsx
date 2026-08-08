import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Quote, Star } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials-section" className="py-20 md:py-28 bg-[#f9f9ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4f46e5] bg-[#4f46e5]/10 px-3 py-1 rounded-full border border-[#4f46e5]/20 mb-4 inline-block">
            Coach Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 font-['Poppins']">
            Loved by 2,500+ Top Coaching Institutes Across India
          </h2>
          <p className="text-lg text-gray-600 font-['Inter']">
            See how high-performing coaches scale their practices with CoachFlow AI.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-8 card-border card-shadow flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-[#4f46e5]/20 mb-4" />
                <p className="text-gray-700 italic text-sm leading-relaxed mb-6 font-['Inter']">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#4f46e5]/20 shadow-xs"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm font-['Poppins']">{item.author}</h4>
                  <p className="text-xs text-gray-500 font-['Inter']">{item.role}</p>
                  <p className="text-[11px] font-semibold text-[#4f46e5] mt-0.5">{item.metrics}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
