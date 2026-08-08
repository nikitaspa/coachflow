import React from 'react';
import { ViewMode } from '../types';
import { Twitter, Linkedin, Sparkles } from 'lucide-react';

interface FooterProps {
  onSelectView: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectView }) => {
  return (
    <footer className="bg-[#151c27] text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-12 border-b border-gray-800 pb-12 mb-8">
        {/* Brand Column */}
        <div className="col-span-1">
          <span className="text-2xl font-bold text-white mb-4 block font-['Poppins']">
            CoachFlow
          </span>
          <p className="text-sm text-gray-400 font-['Inter'] leading-relaxed mb-4">
            Empowering professional coaches worldwide with intelligent automation, predictive client retention, and world-class management tools.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#4f46e5] bg-[#4f46e5]/10 px-3 py-1.5 rounded-lg border border-[#4f46e5]/20 w-max">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Platform v2.4 Active</span>
          </div>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="text-white font-semibold mb-6 font-['Poppins'] tracking-wide text-sm">Product</h4>
          <ul className="space-y-3.5 text-sm font-['Inter']">
            <li>
              <button onClick={() => onSelectView('features')} className="hover:text-white transition-colors cursor-pointer">
                Features
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView('ai-solutions')} className="hover:text-white transition-colors cursor-pointer">
                AI Churn Insights
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView('mobile')} className="hover:text-white transition-colors cursor-pointer">
                Mobile App
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView('pricing')} className="hover:text-white transition-colors cursor-pointer">
                Pricing Plans
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView('register')} className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors cursor-pointer flex items-center gap-1">
                <span>Student Signup (₹500 Bonus)</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Resources Links */}
        <div>
          <h4 className="text-white font-semibold mb-6 font-['Poppins'] tracking-wide text-sm">Resources</h4>
          <ul className="space-y-3.5 text-sm font-['Inter']">
            <li>
              <a href="#" className="hover:text-white transition-colors">Coaching Blog</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Knowledge Base</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Security & Privacy</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Contact Support</a>
            </li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h4 className="text-white font-semibold mb-6 font-['Poppins'] tracking-wide text-sm">Legal</h4>
          <ul className="space-y-3.5 text-sm font-['Inter']">
            <li>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Cookie Preferences</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4 font-['Inter']">
        <p>© {new Date().getFullYear()} CoachFlow Inc. Empowering professional coaches worldwide.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors p-1" aria-label="Twitter">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-white transition-colors p-1" aria-label="LinkedIn">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
