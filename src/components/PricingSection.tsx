import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/mockData';
import { Check, Sparkles, Gift, ArrowRight } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
  onOpenRegister?: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan, onOpenRegister }) => {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section id="pricing-section" className="py-20 md:py-28 bg-white border-t border-[#e2e8f8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4f46e5] bg-[#4f46e5]/10 px-3 py-1 rounded-full border border-[#4f46e5]/20 mb-4 inline-block">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 font-['Poppins']">
            Invest in Scaling Your Coaching Practice
          </h2>
          <p className="text-lg text-gray-600 font-['Inter']">
            Choose the plan that fits your current roster and scale seamlessly as your revenue grows.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-semibold ${!isYearly ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-14 h-8 bg-[#4f46e5] rounded-full p-1 transition-colors cursor-pointer focus:outline-none"
              aria-label="Toggle annual or monthly billing"
            >
              <div
                className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${
                  isYearly ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-sm font-semibold ${isYearly ? 'text-gray-900' : 'text-gray-500'}`}>
              Annual Billing
            </span>
            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
              Save 20%
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.popular
                    ? 'bg-gradient-to-b from-[#f0f3ff] to-white border-2 border-[#4f46e5] shadow-xl shadow-[#4f46e5]/10 scale-102 lg:-translate-y-2'
                    : 'bg-white card-border card-shadow hover:shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#4f46e5] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    MOST POPULAR
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 font-['Poppins']">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-gray-500 min-h-[36px] font-['Inter'] leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <div className="mb-6 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-gray-900 font-['Poppins']">
                      ₹{price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-gray-500 text-sm font-['Inter']">/ month</span>
                    {isYearly && <span className="text-xs text-gray-400 ml-1">(billed annually)</span>}
                  </div>

                  <div className="border-t border-gray-100 pt-6 mb-8 space-y-3.5">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-gray-700 font-['Inter']">
                        <div className="bg-emerald-100 text-emerald-600 p-0.5 rounded-full mt-0.5 shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-[#4f46e5] text-white hover:bg-[#4f46e5]/90 shadow-md shadow-[#4f46e5]/25'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  Get Started with {plan.name}
                </button>
              </div>
            );
          })}
        </div>

        {/* Student Referral Banner */}
        {onOpenRegister && (
          <div className="mt-16 bg-gradient-to-r from-[#4f46e5] via-[#3525cd] to-[#25005a] rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-amber-300 border border-white/20 shrink-0">
                <Gift className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-200 bg-white/10 px-3 py-1 rounded-full border border-white/20 mb-2 inline-block">
                  Student Referral Special
                </span>
                <h3 className="font-['Poppins'] text-2xl font-bold text-white mb-1">
                  Enrolling as a Student?
                </h3>
                <p className="text-sm text-indigo-100 font-['Inter'] max-w-xl">
                  Sign up via our student referral portal to claim your ₹500 instant course credit bonus on STU-REF-2024!
                </p>
              </div>
            </div>

            <button
              onClick={onOpenRegister}
              className="bg-white text-[#3525cd] hover:bg-indigo-50 font-semibold px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer shadow-md transition-all shrink-0"
            >
              <span>Student Sign Up</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
