import React from 'react';
import { ViewMode } from '../types';
import { Sparkles, LayoutDashboard, Menu, X, Gift, Building2 } from 'lucide-react';

interface NavbarProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onOpenLogin: () => void;
  onOpenDashboard: () => void;
  onOpenSuperAdmin?: () => void;
  onOpenRegister: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onSelectView,
  onOpenLogin,
  onOpenDashboard,
  onOpenSuperAdmin,
  onOpenRegister,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks: { label: string; view: ViewMode }[] = [
    { label: 'Features', view: 'features' },
    { label: 'AI Solutions', view: 'ai-solutions' },
    { label: 'Mobile', view: 'mobile' },
    { label: 'Pricing', view: 'pricing' },
    { label: 'Testimonials', view: 'testimonials' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 py-4 border-b border-[#e2e8f8]/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => onSelectView('landing')}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
        >
          <span className="text-2xl font-extrabold text-[#4f46e5] font-['Poppins'] tracking-tight group-hover:opacity-90 transition-opacity">
            CoachFlow
          </span>
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#4f46e5]/10 text-[#4f46e5] border border-[#4f46e5]/20">
            AI Platform
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          {navLinks.map((link) => {
            const isActive = currentView === link.view;
            return (
              <button
                key={link.view}
                onClick={() => onSelectView(link.view)}
                className={`transition-colors py-1 cursor-pointer font-['Inter'] ${
                  isActive
                    ? 'text-gray-900 border-b-2 border-[#4f46e5] font-semibold'
                    : 'hover:text-gray-900 hover:text-[#4f46e5]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={onOpenRegister}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-2 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors border border-emerald-200 cursor-pointer shadow-2xs"
          >
            <Gift className="w-3.5 h-3.5 text-emerald-600" />
            <span>Student Signup</span>
          </button>

          <button
            onClick={onOpenDashboard}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-2 rounded-lg bg-[#f0f3ff] text-[#4f46e5] hover:bg-[#e2e8f8] transition-colors border border-[#4f46e5]/20 cursor-pointer"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Coach View</span>
          </button>

          {onOpenSuperAdmin && (
            <button
              onClick={onOpenSuperAdmin}
              className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-2 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors border border-purple-200 cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-purple-600" />
              <span>Super Admin</span>
            </button>
          )}

          <button
            onClick={onOpenLogin}
            className="text-xs font-semibold text-gray-600 hover:text-gray-900 px-2 py-2 cursor-pointer transition-colors"
          >
            Log In
          </button>

          <button
            onClick={onOpenRegister}
            className="bg-[#4f46e5] text-white px-3.5 py-2 rounded-lg text-xs font-semibold hover:bg-[#4f46e5]/90 btn-hover cursor-pointer shadow-md shadow-[#4f46e5]/20 flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-200" />
            <span>Get Started</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenRegister}
            className="text-xs font-semibold px-2.5 py-1.5 rounded-md bg-emerald-600 text-white cursor-pointer flex items-center gap-1"
          >
            <Gift className="w-3 h-3" />
            <span>Student Signup</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-600 hover:text-gray-900 cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.view}
              onClick={() => {
                onSelectView(link.view);
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 px-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenDashboard();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-[#4f46e5] text-white py-2.5 rounded-lg font-medium text-center"
            >
              Get Started Free
            </button>
            <button
              onClick={() => {
                onOpenLogin();
                setMobileMenuOpen(false);
              }}
              className="w-full text-center py-2 text-gray-600 font-medium"
            >
              Log In
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
