import React from 'react';
import { ArrowRight, Play, Zap, Calendar, Activity, Gift } from 'lucide-react';

interface HeroSectionProps {
  onGetStarted: () => void;
  onWatchDemo: () => void;
  onExploreFeature: () => void;
  onOpenRegister?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onGetStarted,
  onWatchDemo,
  onExploreFeature,
  onOpenRegister,
}) => {
  return (
    <section className="mesh-gradient pt-16 pb-24 md:pt-20 md:pb-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column: Typography & CTAs */}
        <div className="space-y-8 relative z-10">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onExploreFeature}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-[#4f46e5]/20 text-[#4f46e5] text-xs sm:text-sm font-semibold shadow-2xs hover:bg-white transition-all cursor-pointer group"
            >
              <Zap className="w-4 h-4 fill-[#4f46e5]/10 text-[#4f46e5] group-hover:scale-110 transition-transform" />
              <span>AI Churn Prediction</span>
              <span className="text-xs text-gray-400 font-normal">→</span>
            </button>

            {onOpenRegister && (
              <button
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-xs sm:text-sm font-semibold hover:bg-emerald-500/20 transition-all cursor-pointer group"
              >
                <Gift className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                <span>🎁 Student Sign Up (Claim ₹500 Bonus)</span>
              </button>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.12] font-['Poppins']">
            Reclaim 10+ Hours Every Week and Scale Your{' '}
            <span className="text-gradient">Coaching Revenue</span> with AI
          </h1>

          <p className="text-lg text-gray-600 max-w-lg leading-relaxed font-['Inter']">
            The only all-in-one platform that combines intelligent automation, professional management, and mobile freedom into one powerful dashboard.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {onOpenRegister && (
              <button
                onClick={onOpenRegister}
                className="bg-emerald-600 text-white px-6 py-3.5 rounded-xl text-base font-semibold hover:bg-emerald-700 flex items-center gap-2 btn-hover shadow-md shadow-emerald-600/20 cursor-pointer"
              >
                <Gift className="w-5 h-5 text-emerald-200" />
                <span>Student Sign Up</span>
              </button>
            )}

            <button
              onClick={onGetStarted}
              className="bg-[#4f46e5] text-white px-6 py-3.5 rounded-xl text-base font-semibold hover:bg-[#3525cd] flex items-center gap-2 btn-hover shadow-md shadow-[#4f46e5]/25 cursor-pointer"
            >
              <span>Explore Platform</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onWatchDemo}
              className="bg-white border border-[#e2e8f8] text-gray-700 px-5 py-3.5 rounded-xl text-base font-semibold hover:bg-gray-50 flex items-center gap-2 btn-hover shadow-2xs cursor-pointer"
            >
              <Play className="w-4 h-4 text-gray-500 fill-gray-400" />
              <span>Demo</span>
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-4 text-sm text-gray-600 pt-2 font-['Inter']">
            <div className="flex -space-x-2.5 overflow-hidden">
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover shadow-xs"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFSQCGSTS1n-7cv7ZXZD47hazdeFsnEg2KG5xxiFKueNgXjnR22dZZGaQnTE5YFdO3vXkPgHQMW6SJS6XcQk2MTX4D_NS7tnKrS5GPJ-rHMVQA2QhnLaAr_1vI0CS2X9D_kfqBvZIwBng8-EPIhn7MOE8i_L0QZvtKluiIJB2FGej5iVQPe6QafDNyrTQBHDr2kiqMjDnHlZDsipBNIDfYpr7sfc2GgqJqYKIcV1Ez-6p33dg-PCFO"
                alt="Coach Sarah"
              />
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover shadow-xs"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcnTdtCAQ8xXWAHj5LctxWMDBm90TE8eS05e1BXTAelXGAGS-FylS5HNloaggE8Ctm87YlijHoxEq8NgK7gjK39e5lQMfW7b2As662BRRecCAPUtOUROGkirXCzSh6h4UTVOtaERcFQNvAc22zVZB3XXvv_iKLFUWfU_qjJg9FvYxQ3a1LFyO3MeA8ZU039B-vlZRxNer1ws8RSoFZopuv5wd94ld6tIXw3TMinqfKun2RFSbmdLKe"
                alt="Coach Marcus"
              />
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover shadow-xs"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh-td0vF3gvHRrXl4VIP0KuS_ePD7pGK9QpXRliQBNxSo__-LlBb8REhZKapd2DkSZZOSWP_iv65zL_qQmI-La9VfecdwkipQaJ_qXFcpEo0KNpxQX2rI4lyJ1ynyp0k1GHcBx0i_IOnR3nmksnDjhNoCwuQBhzb1OIRWGoexOOH6JySs_aR72kgmWu1GQ5zIjBGhk95WPkozL5LuztVJjfUIjKx7N3_GnLGY_lc0o6T9NUyu45Q3Z"
                alt="Coach Elena"
              />
            </div>
            <p className="font-medium text-gray-700">
              Trusted by <span className="font-bold text-gray-900">2,500+</span> Top Coaches
            </p>
          </div>
        </div>

        {/* Right Column: Dashboard Mockup Preview */}
        <div className="relative z-10 group">
          <div className="bg-white/40 p-3 sm:p-4 rounded-3xl backdrop-blur-xl border border-white/60 shadow-2xl relative transition-all duration-300 group-hover:shadow-[#4f46e5]/10">
            {/* Interactive Preview Overlay on Hover */}
            <div
              onClick={onGetStarted}
              className="cursor-pointer overflow-hidden rounded-2xl relative"
            >
              <img
                alt="Dashboard Mockup"
                className="rounded-xl shadow-lg w-full h-auto object-cover object-top border border-white/30 transform transition-transform duration-500 group-hover:scale-[1.01]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVcvu0m0nPJ1nDmCUFOB9i1xXm-HDUghgbv6Z7aD0cab0ew4NkOR3LBcpmOB-O5FH_sx4Pmwywym7gq5EtP8q03XqoBG4lbRqhGRq9xAmJIOX8XXlHVD4CpyuuSivJnaJzK9cZbv7sIkNFHgjD0RwieBCfTgmk1KJzn77lN1gCs8bF0bFENXTbAyeFFlVm3oMwOu_6mW3xrtXoJS_gpmelVSlORdcCnX5qKUMwAhmReb2P-tMOKmw3"
              />

              {/* Click instruction banner */}
              <div className="absolute inset-0 bg-[#4f46e5]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                <span className="bg-white/90 backdrop-blur-md text-[#4f46e5] font-semibold text-sm px-4 py-2 rounded-full shadow-lg border border-[#4f46e5]/20 flex items-center gap-2">
                  <Activity className="w-4 h-4 animate-spin" />
                  Click to Test Interactive Portal
                </span>
              </div>
            </div>

            {/* Floating Live Sync Active Badge */}
            <div className="absolute -top-4 -right-2 sm:-right-4 glassmorphism px-3.5 py-2 rounded-xl shadow-lg flex items-center gap-2 z-20 border border-white/80">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold text-gray-800 tracking-wide font-['Inter']">
                Live Sync Active
              </span>
            </div>

            {/* Floating Booking Confirmation Alert Card */}
            <div className="absolute -bottom-6 -left-2 sm:-left-6 glassmorphism p-3.5 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3.5 z-20 animate-bounce duration-1000 border border-white/80 max-w-[280px] sm:max-w-none">
              <div className="bg-emerald-100/90 p-2.5 rounded-xl border border-emerald-200 text-emerald-600">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-gray-900 font-['Poppins']">
                  New booking confirmed
                </p>
                <p className="text-[11px] sm:text-xs text-gray-600 font-['Inter'] flex items-center gap-1">
                  <span>For 2:00 PM</span>
                  <span>•</span>
                  <span className="text-[#4f46e5] font-semibold">AI Assistant</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
