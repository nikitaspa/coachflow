import React, { useState } from 'react';
import {
  Search,
  Bell,
  Settings,
  Calendar,
  Wallet,
  Users,
  Share2,
  BookOpen,
  HelpCircle,
  ShieldCheck,
  Plus,
  Copy,
  Check,
  Code,
  Brush,
  BarChart2,
  Clock,
  Sparkles,
  ExternalLink,
  Menu,
  X,
  GraduationCap,
  Award,
  Gift,
  ArrowRight,
  LogOut,
  LayoutDashboard,
  CheckCircle2,
} from 'lucide-react';

interface StudentDashboardViewProps {
  onBackToLanding: () => void;
  onSwitchToCoachPortal?: () => void;
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  onBackToLanding,
  onSwitchToCoachPortal,
}) => {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'courses' | 'wallet' | 'referrals' | 'attendance' | 'support'
  >('dashboard');

  const [referralCopied, setReferralCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showNewSessionModal, setShowNewSessionModal] = useState(false);
  const [sessionSuccessToast, setSessionSuccessToast] = useState(false);
  const [calendarSyncedToast, setCalendarSyncedToast] = useState(false);

  // Copy referral code
  const handleCopyReferral = () => {
    navigator.clipboard.writeText('ROHAN500');
    setReferralCopied(true);
    setTimeout(() => setReferralCopied(false), 2000);
  };

  // WhatsApp Share
  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      'Hey! Join CoachFlow with my student referral code ROHAN500 and get ₹500 off your first premium course!'
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  // Calendar sync
  const handleSyncCalendar = () => {
    setCalendarSyncedToast(true);
    setTimeout(() => setCalendarSyncedToast(false), 3000);
  };

  return (
    <div className="bg-[#f9f9ff] text-[#151c27] font-['Inter'] min-h-screen flex flex-col md:flex-row antialiased selection:bg-[#4f46e5]/20 selection:text-[#4f46e5]">
      {/* Toast Notifications */}
      {calendarSyncedToast && (
        <div className="fixed top-5 right-5 z-50 bg-[#151c27] text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-gray-700 animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold font-['Inter']">
            Sessions synced to your Google Calendar!
          </span>
        </div>
      )}

      {sessionSuccessToast && (
        <div className="fixed top-5 right-5 z-50 bg-[#151c27] text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-gray-700 animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold font-['Inter']">
            New session request submitted successfully!
          </span>
        </div>
      )}

      {/* SideNavBar (Desktop) */}
      <nav className="hidden md:flex flex-col justify-between py-8 w-64 h-screen fixed left-0 top-0 bg-white border-r border-[#dce2f3] z-40">
        <div>
          <div className="px-6 mb-8 flex items-center justify-between">
            <button
              onClick={onBackToLanding}
              className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-[#3525cd] text-white flex items-center justify-center font-bold shadow-sm group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-['Poppins'] text-lg font-bold text-[#3525cd] leading-none">
                  CoachFlow
                </h1>
                <p className="font-['Inter'] text-[11px] font-medium text-[#777587] mt-0.5">
                  Student Portal
                </p>
              </div>
            </button>
          </div>

          <div className="flex flex-col gap-1 px-3">
            {/* Dashboard (Active) */}
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#f0f3ff]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            {/* My Courses */}
            <button
              onClick={() => setActiveTab('courses')}
              className={`flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'courses'
                  ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#f0f3ff]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>My Courses</span>
              <span className="ml-auto bg-[#3525cd] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                3
              </span>
            </button>

            {/* Wallet */}
            <button
              onClick={() => setActiveTab('wallet')}
              className={`flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'wallet'
                  ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#f0f3ff]'
              }`}
            >
              <Wallet className="w-4 h-4" />
              <span>Wallet</span>
              <span className="ml-auto text-emerald-600 text-[11px] font-bold">₹1,250</span>
            </button>

            {/* Referrals */}
            <button
              onClick={() => setActiveTab('referrals')}
              className={`flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'referrals'
                  ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#f0f3ff]'
              }`}
            >
              <Share2 className="w-4 h-4" />
              <span>Referrals</span>
              <span className="ml-auto bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
                12 Active
              </span>
            </button>

            {/* Attendance */}
            <button
              onClick={() => setActiveTab('attendance')}
              className={`flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'attendance'
                  ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#f0f3ff]'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Attendance</span>
              <span className="ml-auto text-emerald-600 text-[11px] font-bold">94%</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1 px-3">
          {onSwitchToCoachPortal && (
            <button
              onClick={onSwitchToCoachPortal}
              className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-[#3525cd] bg-[#f0f3ff] hover:bg-[#e2dfff] transition-colors rounded-xl cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#3525cd]" />
              <span>Switch to Coach View</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('support')}
            className={`flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
              activeTab === 'support'
                ? 'bg-[#e2dfff] text-[#0f0069]'
                : 'text-[#464555] hover:bg-[#f0f3ff]'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Support</span>
          </button>

          <button
            onClick={onBackToLanding}
            className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors rounded-xl cursor-pointer mt-1"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 ml-0 md:ml-64 flex flex-col min-h-screen">
        {/* TopNavBar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#dce2f3] h-16 px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 flex-1">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#464555] hover:text-[#151c27] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Search Bar */}
            <div className="relative w-full max-w-md hidden md:block">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#777587]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, lessons, sessions..."
                className="w-full pl-10 pr-4 py-2 bg-[#f0f3ff] border border-[#c7c4d8] rounded-xl text-xs font-['Inter'] text-[#151c27] placeholder-[#777587] focus:border-[#3525cd] focus:ring-2 focus:ring-[#c3c0ff] outline-none transition-all"
              />
            </div>
          </div>

          {/* Right Action Icons & Profile */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowNotificationModal(!showNotificationModal)}
              className="relative p-2 rounded-full text-[#464555] hover:text-[#3525cd] hover:bg-[#f0f3ff] transition-all cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
            </button>

            <button
              onClick={() => alert('Student Portal Settings: Account preferences & notification triggers.')}
              className="p-2 rounded-full text-[#464555] hover:text-[#3525cd] hover:bg-[#f0f3ff] transition-all cursor-pointer"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* Student User Avatar */}
            <div className="flex items-center gap-3 pl-2 border-l border-[#dce2f3]">
              <div className="relative w-9 h-9 rounded-full bg-[#dce2f3] overflow-hidden border-2 border-[#3525cd]/20">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYytq391h6hsP2BM30R8W5h63GfHNamhNtgvyOdq-qWAEGoGjkNVx3HLFIENueS-9t06oZ9UtbIknxFStCxTirK9AvNbyoC-yKfNAV47uRLPjo_CinNJ8h4pbZlo-0AjYPu7AYE2DOL8SVMow4fLkve2abEtnWhKQdjW0Czhy6ANg8TCUz0KYNk5vAhePxu1oK6n50SB3WoLU0uF6hnGkoQZO0xlifEi1wRhl_7Gr7ymUsd8P9AqZd"
                  alt="Rohan Sharma"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white"></span>
              </div>
              <div className="hidden sm:block text-left">
                <p className="font-['Poppins'] text-xs font-semibold text-[#151c27] leading-none">
                  Rohan Sharma
                </p>
                <p className="font-['Inter'] text-[10px] font-medium text-emerald-600 mt-0.5">
                  Premium Student
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Sidebar Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#dce2f3] p-4 space-y-2 animate-in fade-in slide-in-from-top-2">
            <button
              onClick={() => {
                setActiveTab('dashboard');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl text-[#151c27] hover:bg-[#f0f3ff]"
            >
              <LayoutDashboard className="w-4 h-4 text-[#3525cd]" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('courses');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl text-[#151c27] hover:bg-[#f0f3ff]"
            >
              <BookOpen className="w-4 h-4 text-[#3525cd]" />
              <span>My Courses</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('wallet');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl text-[#151c27] hover:bg-[#f0f3ff]"
            >
              <Wallet className="w-4 h-4 text-[#3525cd]" />
              <span>Wallet (₹1,250)</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('referrals');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl text-[#151c27] hover:bg-[#f0f3ff]"
            >
              <Share2 className="w-4 h-4 text-[#3525cd]" />
              <span>Referrals (12 Active)</span>
            </button>
          </div>
        )}

        {/* Canvas Body */}
        <div className="p-6 md:p-8 flex-1 max-w-7xl mx-auto w-full flex flex-col gap-6">
          {/* Header Greeting Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#151c27] flex items-center gap-2">
                <span>Welcome back, Rohan!</span>
                <span className="text-2xl sm:text-3xl">👋</span>
              </h2>
              <p className="font-['Inter'] text-sm text-[#464555] mt-1">
                Your learning journey is <strong className="text-[#3525cd] font-semibold">65% complete</strong>. Keep it up!
              </p>
            </div>

            <button
              onClick={() => setShowNewSessionModal(true)}
              className="bg-[#4f46e5] hover:bg-[#3525cd] text-white px-5 py-2.5 rounded-xl font-['Inter'] text-xs font-semibold flex items-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Session</span>
            </button>
          </div>

          {/* Stats Row (Bento Grid Style) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Attendance Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#dce2f3] shadow-2xs flex items-center gap-4 hover:shadow-md transition-all duration-200">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="font-['Inter'] text-[11px] font-semibold text-[#777587] uppercase tracking-wider">
                  Attendance
                </p>
                <p className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                  94%
                </p>
              </div>
            </div>

            {/* Wallet Balance Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#dce2f3] shadow-2xs flex items-center gap-4 hover:shadow-md transition-all duration-200">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <p className="font-['Inter'] text-[11px] font-semibold text-[#777587] uppercase tracking-wider">
                  Wallet Balance
                </p>
                <p className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                  ₹1,250
                </p>
              </div>
            </div>

            {/* Total Referrals Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#dce2f3] shadow-2xs flex items-center gap-4 hover:shadow-md transition-all duration-200">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="font-['Inter'] text-[11px] font-semibold text-[#777587] uppercase tracking-wider">
                  Total Referrals
                </p>
                <p className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                  12
                </p>
              </div>
            </div>
          </div>

          {/* Referral Banner */}
          <div className="bg-gradient-to-r from-[#3525cd] via-[#4f46e5] to-[#25005a] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden text-white shadow-md">
            {/* Decorative Ambient Glow */}
            <div className="absolute -right-12 -top-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-100 text-[11px] font-semibold mb-3">
                <Gift className="w-3.5 h-3.5 text-amber-300" />
                <span>Student Referral Bonus Active</span>
              </div>
              <h3 className="font-['Poppins'] text-2xl font-bold mb-2">
                Share the knowledge, earn rewards!
              </h3>
              <p className="font-['Inter'] text-sm text-[#c3c0ff] mb-5 leading-relaxed">
                Invite your friends to join CoachFlow. You both get <strong className="text-white font-semibold">₹500 credits</strong> when they sign up for their first premium course.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <div className="bg-white/20 border border-white/30 rounded-xl px-4 py-2 flex items-center gap-3 backdrop-blur-sm">
                  <span className="font-['Inter'] text-sm font-bold tracking-widest uppercase text-white">
                    ROHAN500
                  </span>
                  <button
                    onClick={handleCopyReferral}
                    className="hover:text-purple-200 transition-colors cursor-pointer text-xs flex items-center gap-1 bg-white/10 px-2 py-1 rounded-md"
                    title="Copy Referral Code"
                  >
                    {referralCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span className="text-emerald-300 font-medium">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  onClick={handleWhatsAppShare}
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-xl font-['Inter'] text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share on WhatsApp</span>
                </button>
              </div>
            </div>

            <div className="relative z-10 w-28 h-28 shrink-0 bg-white/10 rounded-full flex items-center justify-center border-4 border-white/20 shadow-inner">
              <Gift className="w-14 h-14 text-amber-300 animate-bounce" />
            </div>
          </div>

          {/* Content Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* My Courses Column */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="bg-white rounded-2xl p-6 border border-[#dce2f3] shadow-2xs h-full flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-['Poppins'] text-lg font-bold text-[#151c27]">
                    My Courses
                  </h3>
                  <button
                    onClick={() => setActiveTab('courses')}
                    className="font-['Inter'] text-xs font-semibold text-[#3525cd] hover:underline cursor-pointer"
                  >
                    View All
                  </button>
                </div>

                <div className="flex flex-col gap-6 flex-1">
                  {/* Course Item 1 */}
                  <div className="p-3 hover:bg-[#f0f3ff] rounded-xl transition-all border border-transparent hover:border-[#dce2f3]">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#3525cd]/10 text-[#3525cd] flex items-center justify-center font-bold">
                          <Code className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-['Inter'] text-sm font-semibold text-[#151c27] block">
                            Advanced React & UI Patterns
                          </span>
                          <span className="font-['Inter'] text-[11px] text-[#777587]">
                            Module 8 of 12 • 4 lessons left
                          </span>
                        </div>
                      </div>
                      <span className="font-['Inter'] text-xs font-bold text-[#3525cd]">
                        72%
                      </span>
                    </div>
                    <div className="w-full bg-[#e2e8f8] h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#3525cd] h-full rounded-full transition-all duration-500"
                        style={{ width: '72%' }}
                      ></div>
                    </div>
                  </div>

                  {/* Course Item 2 */}
                  <div className="p-3 hover:bg-[#f0f3ff] rounded-xl transition-all border border-transparent hover:border-[#dce2f3]">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                          <Brush className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-['Inter'] text-sm font-semibold text-[#151c27] block">
                            Design Systems for Scale
                          </span>
                          <span className="font-['Inter'] text-[11px] text-[#777587]">
                            Module 4 of 8 • 6 lessons left
                          </span>
                        </div>
                      </div>
                      <span className="font-['Inter'] text-xs font-bold text-orange-600">
                        45%
                      </span>
                    </div>
                    <div className="w-full bg-[#e2e8f8] h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-orange-500 h-full rounded-full transition-all duration-500"
                        style={{ width: '45%' }}
                      ></div>
                    </div>
                  </div>

                  {/* Course Item 3 */}
                  <div className="p-3 hover:bg-[#f0f3ff] rounded-xl transition-all border border-transparent hover:border-[#dce2f3]">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                          <BarChart2 className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-['Inter'] text-sm font-semibold text-[#151c27] block">
                            Data Science Fundamentals
                          </span>
                          <span className="font-['Inter'] text-[11px] text-[#777587]">
                            Module 1 of 10 • Just started
                          </span>
                        </div>
                      </div>
                      <span className="font-['Inter'] text-xs font-bold text-emerald-600">
                        12%
                      </span>
                    </div>
                    <div className="w-full bg-[#e2e8f8] h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                        style={{ width: '12%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Sessions Column */}
            <div className="flex flex-col gap-4">
              <div className="bg-white rounded-2xl p-6 border border-[#dce2f3] shadow-2xs h-full flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-['Poppins'] text-lg font-bold text-[#151c27]">
                      Upcoming
                    </h3>
                    <span className="bg-[#e2e8f8] text-[#464555] px-2.5 py-1 rounded-md font-['Inter'] text-[10px] font-bold uppercase tracking-wider">
                      Today
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    {/* Session 1 */}
                    <div className="flex gap-3 p-3 hover:bg-[#f0f3ff] rounded-xl transition-colors border border-transparent hover:border-[#dce2f3]">
                      <div className="flex flex-col items-center justify-center w-12 h-12 bg-[#e2e8f8] rounded-xl shrink-0">
                        <span className="font-['Inter'] text-[10px] font-bold text-[#777587] uppercase">
                          Oct
                        </span>
                        <span className="font-['Poppins'] text-lg font-bold text-[#151c27] leading-none">
                          24
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-['Inter'] text-xs font-bold text-[#151c27] line-clamp-1">
                          State Management Deep Dive
                        </h4>
                        <p className="font-['Inter'] text-[11px] text-[#777587] flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3 text-[#3525cd]" />
                          <span>10:00 AM - 11:30 AM</span>
                        </p>
                      </div>
                    </div>

                    {/* Session 2 */}
                    <div className="flex gap-3 p-3 hover:bg-[#f0f3ff] rounded-xl transition-colors border border-transparent hover:border-[#dce2f3]">
                      <div className="flex flex-col items-center justify-center w-12 h-12 bg-[#e2e8f8] rounded-xl shrink-0">
                        <span className="font-['Inter'] text-[10px] font-bold text-[#777587] uppercase">
                          Oct
                        </span>
                        <span className="font-['Poppins'] text-lg font-bold text-[#151c27] leading-none">
                          25
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-['Inter'] text-xs font-bold text-[#151c27] line-clamp-1">
                          Interactive Prototyping Workshop
                        </h4>
                        <p className="font-['Inter'] text-[11px] text-[#777587] flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3 text-[#3525cd]" />
                          <span>02:00 PM - 04:00 PM</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSyncCalendar}
                  className="w-full mt-6 bg-[#f0f3ff] hover:bg-[#e2dfff] text-[#3525cd] border border-[#3525cd]/20 py-2.5 rounded-xl font-['Inter'] text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Sync to Calendar</span>
                </button>
              </div>
            </div>
          </div>

          {/* Trending Suggestion (Glassmorphism inspired card) */}
          <div className="bg-gradient-to-r from-[#f0f3ff] to-[#dce2f3] rounded-2xl p-6 border border-[#c7c4d8] shadow-2xs flex flex-col md:flex-row gap-6 items-center relative overflow-hidden">
            {/* Background Dot Pattern */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#3525cd 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            ></div>

            <div className="relative z-10 w-full md:w-1/3 aspect-video rounded-xl overflow-hidden border border-[#c7c4d8] shadow-inner shrink-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjxIOyAe8P9r0AMX-94arI9aReV4OuB0qG0YaUSDdZ5h42tZ4n5NJe849ucSknA4i0sbKD44ssMdNPrFPLk3lqh7gQJ4HpspAXGaVGpOh4zky25WsDWNU1qzj_HdX9gRFr2JJcV8vXmlj7jcNUPzLaa-P2Ut0gVjElZsk49r_xydy2h7ajHM9GqMnXWfi6sIRyTZL2txhWymxKxDW3hkJ58Xgsf_xFdi-sUkyq-fnjDHrwK77cNZX8"
                alt="Next.js 14 Masterclass IDE"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 bg-[#3525cd] text-white px-2 py-0.5 rounded-md font-['Inter'] text-[10px] font-bold uppercase tracking-wider">
                Trending
              </div>
            </div>

            <div className="relative z-10 flex-1">
              <h3 className="font-['Poppins'] text-xl font-bold text-[#151c27] mb-2">
                Unlock the Power of Full-Stack
              </h3>
              <p className="font-['Inter'] text-xs text-[#464555] mb-4 leading-relaxed">
                Based on your interest in React, you might love our <strong>Next.js 14 Masterclass</strong>. Finish your current course this week to get a <span className="text-[#3525cd] font-bold">20% loyalty discount</span>!
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => alert('Enrolled in Next.js 14 Masterclass Preview!')}
                  className="bg-[#3525cd] hover:bg-[#0f0069] text-white px-5 py-2.5 rounded-xl font-['Inter'] text-xs font-semibold transition-all shadow-sm cursor-pointer flex items-center gap-1.5"
                >
                  <span>Explore Path</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => alert('Saved to wishlist for later!')}
                  className="text-[#464555] hover:text-[#3525cd] font-['Inter'] text-xs font-medium transition-colors cursor-pointer px-3 py-2"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* New Session Request Modal */}
      {showNewSessionModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#dce2f3] space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center border-b border-[#dce2f3] pb-3">
              <h3 className="font-['Poppins'] font-bold text-lg text-[#151c27]">
                Book a New Learning Session
              </h3>
              <button
                onClick={() => setShowNewSessionModal(false)}
                className="text-[#777587] hover:text-[#151c27] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#464555] font-['Inter']">
              Select your course topic and preferred mentor time slot to schedule a 1-on-1 session.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#151c27] mb-1">
                  Select Course
                </label>
                <select className="w-full p-2.5 border border-[#c7c4d8] rounded-xl text-xs font-['Inter'] text-[#151c27] outline-none">
                  <option>Advanced React & UI Patterns</option>
                  <option>Design Systems for Scale</option>
                  <option>Data Science Fundamentals</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#151c27] mb-1">
                  Preferred Date & Time
                </label>
                <input
                  type="datetime-local"
                  className="w-full p-2.5 border border-[#c7c4d8] rounded-xl text-xs font-['Inter'] text-[#151c27] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#151c27] mb-1">
                  Topic / Questions
                </label>
                <textarea
                  placeholder="What would you like to focus on in this session?"
                  rows={3}
                  className="w-full p-2.5 border border-[#c7c4d8] rounded-xl text-xs font-['Inter'] text-[#151c27] outline-none resize-none"
                ></textarea>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowNewSessionModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-[#464555] hover:bg-[#f0f3ff] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowNewSessionModal(false);
                  setSessionSuccessToast(true);
                  setTimeout(() => setSessionSuccessToast(false), 3000);
                }}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#3525cd] hover:bg-[#0f0069] text-white cursor-pointer"
              >
                Confirm Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Modal */}
      {showNotificationModal && (
        <div className="fixed top-16 right-6 z-50 bg-white rounded-2xl w-80 p-4 shadow-2xl border border-[#dce2f3] space-y-3 animate-in fade-in slide-in-from-top-2">
          <div className="flex justify-between items-center border-b border-[#dce2f3] pb-2">
            <h4 className="font-['Poppins'] font-bold text-xs text-[#151c27]">
              Student Notifications
            </h4>
            <button
              onClick={() => setShowNotificationModal(false)}
              className="text-[#777587] hover:text-[#151c27] text-xs cursor-pointer"
            >
              Close
            </button>
          </div>

          <div className="space-y-2 text-xs font-['Inter']">
            <div className="p-2.5 bg-[#f0f3ff] rounded-xl border border-[#dce2f3]">
              <p className="font-semibold text-[#151c27]">Referral Bonus Credit!</p>
              <p className="text-[11px] text-[#464555]">
                Aisha used code ROHAN500. ₹500 credited to your wallet.
              </p>
              <span className="text-[9px] text-[#777587] block mt-1">2 hours ago</span>
            </div>

            <div className="p-2.5 bg-white rounded-xl border border-[#dce2f3]">
              <p className="font-semibold text-[#151c27]">Upcoming Live Session</p>
              <p className="text-[11px] text-[#464555]">
                State Management Deep Dive starts in 30 mins.
              </p>
              <span className="text-[9px] text-[#777587] block mt-1">Today 9:30 AM</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
