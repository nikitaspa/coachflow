import React from 'react';
import { X, Play, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchDashboard: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  onClose,
  onLaunchDashboard,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative overflow-hidden animate-in fade-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-2 rounded-full cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold text-[#4f46e5] bg-[#4f46e5]/10 px-3 py-1 rounded-full border border-[#4f46e5]/20 mb-2 inline-block">
              Interactive Product Tour
            </span>
            <h3 className="text-2xl font-bold text-gray-900 font-['Poppins']">
              CoachFlow AI Platform Preview
            </h3>
            <p className="text-sm text-gray-600 font-['Inter']">
              Discover how AI-driven predictive churn, smart scheduling, and mobile check-ins automate your coaching workflow.
            </p>
          </div>

          {/* Video Placeholder Container */}
          <div className="relative rounded-2xl overflow-hidden bg-gray-900 aspect-video flex items-center justify-center group shadow-inner">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVcvu0m0nPJ1nDmCUFOB9i1xXm-HDUghgbv6Z7aD0cab0ew4NkOR3LBcpmOB-O5FH_sx4Pmwywym7gq5EtP8q03XqoBG4lbRqhGRq9xAmJIOX8XXlHVD4CpyuuSivJnaJzK9cZbv7sIkNFHgjD0RwieBCfTgmk1KJzn77lN1gCs8bF0bFENXTbAyeFFlVm3oMwOu_6mW3xrtXoJS_gpmelVSlORdcCnX5qKUMwAhmReb2P-tMOKmw3"
              alt="Demo Thumbnail"
              className="w-full h-full object-cover opacity-70 group-hover:opacity-80 transition-opacity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 mb-1">
                <Sparkles className="w-3.5 h-3.5" /> AI Engine Demo Ready
              </span>
              <p className="font-bold text-lg font-['Poppins']">Full Interactive Sandbox Included</p>
            </div>

            <button
              onClick={() => {
                onClose();
                onLaunchDashboard();
              }}
              className="absolute w-16 h-16 bg-[#4f46e5] text-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform cursor-pointer"
            >
              <Play className="w-7 h-7 fill-white ml-1" />
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 text-xs font-['Inter'] text-gray-700">
            <div className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Predictive Churn Engine</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Automated QR Attendance</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Mobile Client Chat</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl"
            >
              Close
            </button>

            <button
              onClick={() => {
                onClose();
                onLaunchDashboard();
              }}
              className="bg-[#4f46e5] text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#4f46e5]/90 flex items-center gap-2 cursor-pointer shadow-md shadow-[#4f46e5]/20"
            >
              <span>Launch Live Interactive App</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
