import React from 'react';
import { Zap, Calendar, QrCode, ArrowRight } from 'lucide-react';

interface FeaturesSectionProps {
  onOpenInsightTab: () => void;
  onOpenScheduleTab: () => void;
  onOpenAttendanceTab: () => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  onOpenInsightTab,
  onOpenScheduleTab,
  onOpenAttendanceTab,
}) => {
  return (
    <section id="features-section" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4f46e5] bg-[#4f46e5]/10 px-3 py-1 rounded-full border border-[#4f46e5]/20 mb-4 inline-block">
            Core AI Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 font-['Poppins'] tracking-tight">
            Supercharge Growth with AI
          </h2>
          <p className="text-lg text-gray-600 font-['Inter'] leading-relaxed">
            Leverage enterprise-grade artificial intelligence to automate the mundane and focus on what you do best: coaching.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1: AI-Driven Insights */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 card-border card-shadow hover:-translate-y-2 transition-all duration-300 group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 bg-[#f0f3ff] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#4f46e5] transition-colors shadow-xs">
                <Zap className="w-7 h-7 text-[#4f46e5] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-['Poppins']">
                AI-Driven Insights
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed font-['Inter'] text-sm sm:text-base">
                Predict student churn before it happens with behavior analysis. Identify your highest-growth opportunities automatically.
              </p>
            </div>
            <button
              onClick={onOpenInsightTab}
              className="text-[#4f46e5] font-semibold flex items-center gap-2 hover:gap-3 transition-all font-['Inter'] group-hover:text-[#712ae2] cursor-pointer text-left"
            >
              <span>Explore Insights</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Feature 2: Smart Scheduling */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 card-border card-shadow hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4f46e5]/5 rounded-bl-full -z-10 transition-transform group-hover:scale-125"></div>
            <div>
              <div className="w-14 h-14 bg-[#f0f3ff] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#4f46e5] transition-colors shadow-xs">
                <Calendar className="w-7 h-7 text-[#4f46e5] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-['Poppins']">
                Smart Scheduling
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed font-['Inter'] text-sm sm:text-base">
                Enjoy 100% conflict-free booking. Our AI engine handles timezone shifts, travel time, and recurring session logic instantly.
              </p>
            </div>
            <button
              onClick={onOpenScheduleTab}
              className="text-[#4f46e5] font-semibold flex items-center gap-2 hover:gap-3 transition-all font-['Inter'] group-hover:text-[#712ae2] cursor-pointer text-left"
            >
              <span>Set My Schedule</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Feature 3: Automated Attendance */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 card-border card-shadow hover:-translate-y-2 transition-all duration-300 group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 bg-[#f0f3ff] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#4f46e5] transition-colors shadow-xs">
                <QrCode className="w-7 h-7 text-[#4f46e5] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-['Poppins']">
                Automated Attendance
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed font-['Inter'] text-sm sm:text-base">
                Zero manual entry. Use high-speed QR Scanning or facial recognition triggers to log attendance and session notes.
              </p>
            </div>
            <button
              onClick={onOpenAttendanceTab}
              className="text-[#4f46e5] font-semibold flex items-center gap-2 hover:gap-3 transition-all font-['Inter'] group-hover:text-[#712ae2] cursor-pointer text-left"
            >
              <span>See Technology</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
