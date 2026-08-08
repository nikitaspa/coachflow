import React from 'react';
import { ShieldCheck, Award, Users } from 'lucide-react';

export const TrustedLogos: React.FC = () => {
  return (
    <section className="bg-white py-10 border-y border-[#e2e8f8]/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs uppercase tracking-widest text-gray-400 font-semibold mb-6">
          POWERING TOP-TIER COACHING ACADEMIES & ENTERPRISE FACILITATORS
        </p>
        <div className="flex flex-wrap justify-center sm:justify-between items-center gap-8 md:gap-12 opacity-60 hover:opacity-100 transition-all duration-500">
          <div className="flex items-center gap-2 text-gray-500 font-bold tracking-wider uppercase font-['Poppins'] text-base md:text-lg">
            <Award className="w-5 h-5 text-[#4f46e5]" />
            <span>SUMMIT ATHLETICS</span>
          </div>

          <div className="flex items-center gap-2 text-gray-500 font-bold tracking-wider uppercase font-['Poppins'] text-base md:text-lg">
            <Users className="w-5 h-5 text-[#712ae2]" />
            <span>ELITE MENTORS</span>
          </div>

          <div className="flex items-center gap-2 text-gray-500 font-bold tracking-wider uppercase font-['Poppins'] text-base md:text-lg">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>LEADERSHIP INST.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
