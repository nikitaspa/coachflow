import React from 'react';
import { Check, Smartphone, MessageSquare, Bell, TrendingUp } from 'lucide-react';

interface MobileAppSectionProps {
  onOpenMobileTab: () => void;
}

export const MobileAppSection: React.FC<MobileAppSectionProps> = ({ onOpenMobileTab }) => {
  return (
    <section id="mobile-section" className="py-20 md:py-28 bg-[#f0f3ff] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column: Details & Benefits */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#4f46e5] bg-white px-3 py-1 rounded-full border border-[#4f46e5]/20 mb-4 inline-block shadow-xs">
            Mobile First Coaching
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 font-['Poppins'] leading-tight">
            Manage your empire from the palm of your hand
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed font-['Inter']">
            Your office is wherever you are. CoachFlow Mobile brings the full power of your dashboard to iOS and Android, designed for speed and clarity.
          </p>

          <ul className="space-y-4 mb-10">
            <li className="flex items-center gap-3.5 text-gray-800 font-medium font-['Inter'] bg-white/70 p-3.5 rounded-xl border border-white/80 shadow-xs backdrop-blur-xs">
              <div className="bg-emerald-100 p-1.5 rounded-lg text-emerald-600 shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <span>Instant Client Chat & Voice Notes</span>
            </li>
            <li className="flex items-center gap-3.5 text-gray-800 font-medium font-['Inter'] bg-white/70 p-3.5 rounded-xl border border-white/80 shadow-xs backdrop-blur-xs">
              <div className="bg-emerald-100 p-1.5 rounded-lg text-emerald-600 shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <span>Smart Push Notifications for Bookings</span>
            </li>
            <li className="flex items-center gap-3.5 text-gray-800 font-medium font-['Inter'] bg-white/70 p-3.5 rounded-xl border border-white/80 shadow-xs backdrop-blur-xs">
              <div className="bg-emerald-100 p-1.5 rounded-lg text-emerald-600 shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <span>Live Financial Reporting & Payouts</span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-4">
            <button onClick={onOpenMobileTab} className="cursor-pointer">
              <img
                alt="Download on App Store"
                className="h-12 w-auto rounded-lg cursor-pointer hover:opacity-90 transition-opacity shadow-md hover:-translate-y-1 transform duration-300"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOdfCzPt4lndP_F36rMPUS7B09P9NuE4-pZWYYS8udJsgUPjAkKdty_-jYrQOtQWNpmalYcVcHwCAdFtdyDMY6P3NfYqvWVCyvcgG7TNX89MN_pplHYKT3-b1DU4QRpF3Zw3dJRAvEdAFXy1Lq-aMTAmPTSqgu1oipXDjjhCXZSbfM4WOBG9_MddJFF34NSHe4_FI96oCiFEKpLtr_TYvx3x3XdsdESfEoZd-QE0ADDXH0kU4l4ba1"
              />
            </button>
            <button onClick={onOpenMobileTab} className="cursor-pointer">
              <img
                alt="Get it on Google Play"
                className="h-12 w-auto rounded-lg cursor-pointer hover:opacity-90 transition-opacity shadow-md hover:-translate-y-1 transform duration-300"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH4WwgyweOIyo0fJSXICkyu9IGRDsQqIyXfERy_w__SylDjMATqEAqAIarN-XUs2stfQeSufHWmWKbYGKVTyEqEjomTE7L9Q_Kz3SKzV4b9Vg1oBk48LFd2CgHOFMY-JN3YPj7LcNnFMtVq68wTQzWQr-2xhZHJlhtDQeqPwyzlWekKEtYsaa3m6jFRS1A8yxYBUI3DKVplKGoEqi97moKmFDlO87Y3j3aaO9C3NhFTH88sOsvHkm7"
              />
            </button>

            <button
              onClick={onOpenMobileTab}
              className="ml-auto text-xs font-semibold text-[#4f46e5] underline hover:text-[#712ae2] cursor-pointer flex items-center gap-1"
            >
              <Smartphone className="w-4 h-4" />
              Open Mobile Simulator
            </button>
          </div>
        </div>

        {/* Right Column: Mobile Device Simulator Container */}
        <div className="relative flex justify-center items-center">
          <div
            onClick={onOpenMobileTab}
            className="cursor-pointer relative w-72 h-[560px] sm:h-[600px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden z-10 flex items-center justify-center transform transition-all duration-500 hover:scale-105 group"
          >
            <img
              alt="Mobile App Mockup"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCldZjzwfpPIMbta3oMAI6C5IrVFk5x1YvyyTg02_mnAd2fL0NTzThh6vDShSIAYIi01AETAJj2gpidHL-wSjiWhjot4oJgF9pOPHYOWAuRseXDa_WhWUiuYP8sgpKz1VG1L44jB2r5EiVjQv3Zbyq2yZZGXTORx2jwBsHcEjurJ0zVzVy5OOk_OS6wHa5lYmoH7y-yeDF8K0XB1YsSU3geKpiC9Z0laYosBdaX3-yRlMZoLLZsH0G_"
            />

            {/* Hover overlay hint */}
            <div className="absolute inset-0 bg-[#4f46e5]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-white/95 text-[#4f46e5] font-bold text-xs px-4 py-2 rounded-full shadow-lg">
                Click to Test Mobile App
              </span>
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-tr from-[#4f46e5]/30 via-[#712ae2]/20 to-transparent blur-3xl rounded-full scale-125 -z-0 opacity-70"></div>
        </div>
      </div>
    </section>
  );
};
