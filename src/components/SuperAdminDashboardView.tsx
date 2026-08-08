import React, { useState } from 'react';
import {
  Search,
  Bell,
  Settings,
  Building2,
  Users,
  DollarSign,
  TrendingDown,
  TrendingUp,
  Download,
  Plus,
  MoreVertical,
  ShieldCheck,
  HelpCircle,
  LayoutDashboard,
  Layers,
  Activity,
  Sliders,
  LogOut,
  GraduationCap,
  X,
  CheckCircle2,
  AlertCircle,
  Clock,
  Filter,
  Eye,
  Check,
  Ban,
  Sparkles,
  ArrowUpRight,
  ChevronDown,
  Menu,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from 'recharts';

interface SuperAdminDashboardViewProps {
  onBackToLanding: () => void;
  onSwitchToCoachPortal?: () => void;
  onSwitchToStudentPortal?: () => void;
}

interface Institute {
  id: string;
  name: string;
  owner: string;
  email: string;
  plan: 'Starter' | 'Professional' | 'Enterprise';
  status: 'Active' | 'Pending Review' | 'Suspended';
  mrr: string;
  studentsCount: number;
  registeredDate: string;
  initials: string;
  badgeBg: string;
  badgeText: string;
}

const INITIAL_INSTITUTES: Institute[] = [
  {
    id: 'inst-1',
    name: 'Apex Athletics',
    owner: 'David Chen',
    email: 'david@apexathletics.com',
    plan: 'Professional',
    status: 'Active',
    mrr: '$1,250',
    studentsCount: 340,
    registeredDate: 'Oct 24, 2023',
    initials: 'A',
    badgeBg: 'bg-[#e2dfff]',
    badgeText: 'text-[#3525cd]',
  },
  {
    id: 'inst-2',
    name: 'Elevate Coaching Ltd',
    owner: 'Sarah Miller',
    email: 'sarah@elevatecoach.co',
    plan: 'Enterprise',
    status: 'Pending Review',
    mrr: '$3,800',
    studentsCount: 1200,
    registeredDate: 'Oct 23, 2023',
    initials: 'E',
    badgeBg: 'bg-purple-100',
    badgeText: 'text-purple-700',
  },
  {
    id: 'inst-3',
    name: 'GlowUp Mentors',
    owner: 'Maria Rossi',
    email: 'maria@glowup.io',
    plan: 'Starter',
    status: 'Suspended',
    mrr: '$450',
    studentsCount: 85,
    registeredDate: 'Oct 20, 2023',
    initials: 'G',
    badgeBg: 'bg-rose-100',
    badgeText: 'text-rose-700',
  },
  {
    id: 'inst-4',
    name: 'Quantum Skills Academy',
    owner: 'Dr. Alex Vance',
    email: 'vance@quantumskills.edu',
    plan: 'Enterprise',
    status: 'Active',
    mrr: '$5,400',
    studentsCount: 2450,
    registeredDate: 'Oct 18, 2023',
    initials: 'Q',
    badgeBg: 'bg-indigo-100',
    badgeText: 'text-indigo-700',
  },
  {
    id: 'inst-5',
    name: 'Zenith Learning Lab',
    owner: 'Priya Sharma',
    email: 'priya@zenithlab.org',
    plan: 'Professional',
    status: 'Active',
    mrr: '$1,900',
    studentsCount: 510,
    registeredDate: 'Oct 15, 2023',
    initials: 'Z',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-700',
  },
];

const REVENUE_DATA = [
  { month: 'Jan', revenue: 420000, institutes: 920 },
  { month: 'Feb', revenue: 480000, institutes: 970 },
  { month: 'Mar', revenue: 530000, institutes: 1010 },
  { month: 'Apr', revenue: 590000, institutes: 1080 },
  { month: 'May', revenue: 640000, institutes: 1120 },
  { month: 'Jun', revenue: 710000, institutes: 1180 },
  { month: 'Jul', revenue: 760000, institutes: 1210 },
  { month: 'Aug', revenue: 842000, institutes: 1284 },
];

const PLAN_DISTRIBUTION = [
  { name: 'Enterprise', value: 42, color: '#3525cd' },
  { name: 'Professional', value: 38, color: '#712ae2' },
  { name: 'Starter', value: 20, color: '#006693' },
];

export const SuperAdminDashboardView: React.FC<SuperAdminDashboardViewProps> = ({
  onBackToLanding,
  onSwitchToCoachPortal,
  onSwitchToStudentPortal,
}) => {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'institutes' | 'users' | 'financials' | 'system'
  >('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const [institutes, setInstitutes] = useState<Institute[]>(INITIAL_INSTITUTES);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Pending Review' | 'Suspended'>('All');
  const [selectedTimeframe, setSelectedTimeframe] = useState('Last 12 Months');

  // Modals
  const [showOnboardModal, setShowOnboardModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [selectedInstituteDetails, setSelectedInstituteDetails] = useState<Institute | null>(null);
  const [activeActionMenuId, setActiveActionMenuId] = useState<string | null>(null);

  // New Institute Form state
  const [newInstName, setNewInstName] = useState('');
  const [newInstOwner, setNewInstOwner] = useState('');
  const [newInstEmail, setNewInstEmail] = useState('');
  const [newInstPlan, setNewInstPlan] = useState<'Starter' | 'Professional' | 'Enterprise'>('Professional');

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Onboard Submit
  const handleOnboardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInstName || !newInstOwner) return;

    const newInst: Institute = {
      id: `inst-${Date.now()}`,
      name: newInstName,
      owner: newInstOwner,
      email: newInstEmail || `${newInstName.toLowerCase().replace(/\s+/g, '')}@institute.com`,
      plan: newInstPlan,
      status: 'Active',
      mrr: newInstPlan === 'Enterprise' ? '$3,500' : newInstPlan === 'Professional' ? '$1,500' : '$499',
      studentsCount: 150,
      registeredDate: 'Today',
      initials: newInstName.charAt(0).toUpperCase(),
      badgeBg: 'bg-emerald-100',
      badgeText: 'text-emerald-700',
    };

    setInstitutes([newInst, ...institutes]);
    setShowOnboardModal(false);
    setNewInstName('');
    setNewInstOwner('');
    setNewInstEmail('');
    triggerToast(`Institute "${newInstName}" successfully onboarded!`);
  };

  // Toggle status
  const handleToggleStatus = (id: string, currentStatus: string) => {
    setInstitutes((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextStatus = currentStatus === 'Active' ? 'Suspended' : 'Active';
          return {
            ...item,
            status: nextStatus,
          };
        }
        return item;
      })
    );
    setActiveActionMenuId(null);
    triggerToast(`Status updated for institute.`);
  };

  // Filtered institutes
  const filteredInstitutes = institutes.filter((inst) => {
    const matchesSearch =
      inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inst.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inst.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || inst.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-[#f9f9ff] text-[#151c27] font-['Inter'] h-screen flex overflow-hidden antialiased selection:bg-[#4f46e5]/20 selection:text-[#4f46e5]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#151c27] text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-gray-700 animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold font-['Inter']">{toastMessage}</span>
        </div>
      )}

      {/* SideNavBar (Platform Admin - Desktop) */}
      <nav className="bg-white w-64 h-screen fixed left-0 top-0 border-r border-[#dce2f3] flex flex-col justify-between py-8 z-40 hidden md:flex">
        <div>
          <div className="px-6 mb-8 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#3525cd] text-white flex items-center justify-center font-bold shadow-md">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="font-[#Poppins] text-lg font-bold text-[#3525cd] block leading-none">
                CoachFlow
              </span>
              <span className="font-['Inter'] text-[10px] font-semibold text-[#777587] uppercase tracking-wider">
                Platform Admin
              </span>
            </div>
          </div>

          <div className="px-6 mb-6">
            <div className="p-2.5 rounded-xl bg-[#f0f3ff] border border-[#dce2f3]">
              <p className="font-['Inter'] text-[10px] font-bold text-[#777587] uppercase tracking-wider">
                System Workspace
              </p>
              <p className="font-['Poppins'] text-xs font-bold text-[#151c27] mt-0.5">
                Super Admin Dashboard
              </p>
            </div>
          </div>

          <ul className="flex flex-col gap-1 px-3">
            <li>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                    : 'text-[#464555] hover:bg-[#f0f3ff]'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-[#3525cd]" />
                <span>Global Dashboard</span>
              </button>
            </li>

            <li>
              <button
                onClick={() => setActiveTab('institutes')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'institutes'
                    ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                    : 'text-[#464555] hover:bg-[#f0f3ff]'
                }`}
              >
                <Building2 className="w-4 h-4 text-[#3525cd]" />
                <span>Institutes</span>
                <span className="ml-auto bg-[#3525cd] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  1,284
                </span>
              </button>
            </li>

            <li>
              <button
                onClick={() => setActiveTab('users')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'users'
                    ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                    : 'text-[#464555] hover:bg-[#f0f3ff]'
                }`}
              >
                <Users className="w-4 h-4 text-[#3525cd]" />
                <span>Users & Coaches</span>
              </button>
            </li>

            <li>
              <button
                onClick={() => setActiveTab('financials')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'financials'
                    ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                    : 'text-[#464555] hover:bg-[#f0f3ff]'
                }`}
              >
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <span>Financials & MRR</span>
              </button>
            </li>

            <li>
              <button
                onClick={() => setActiveTab('system')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'system'
                    ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                    : 'text-[#464555] hover:bg-[#f0f3ff]'
                }`}
              >
                <Sliders className="w-4 h-4 text-[#3525cd]" />
                <span>System Config</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Portal Switchers */}
        <div className="flex flex-col gap-1 px-3 border-t border-[#dce2f3] pt-4">
          {onSwitchToCoachPortal && (
            <button
              onClick={onSwitchToCoachPortal}
              className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-[#3525cd] bg-[#f0f3ff] hover:bg-[#e2dfff] transition-colors rounded-xl cursor-pointer min-h-[44px]"
            >
              <ShieldCheck className="w-4 h-4 text-[#3525cd]" />
              <span>Coach Workspace</span>
            </button>
          )}

          {onSwitchToStudentPortal && (
            <button
              onClick={onSwitchToStudentPortal}
              className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors rounded-xl cursor-pointer min-h-[44px]"
            >
              <GraduationCap className="w-4 h-4 text-emerald-600" />
              <span>Student View Portal</span>
            </button>
          )}

          <button
            onClick={onBackToLanding}
            className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors rounded-xl cursor-pointer mt-1 min-h-[44px]"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation (Super Admin) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in"
          />

          {/* Drawer Content */}
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between py-6 px-4 z-50 animate-in slide-in-from-left duration-200 overflow-y-auto">
            <div>
              {/* Header & Close */}
              <div className="flex items-center justify-between pb-4 border-b border-[#dce2f3] mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#3525cd] text-white flex items-center justify-center font-bold shadow-md">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-['Poppins'] text-base font-bold text-[#3525cd] block leading-none">
                      CoachFlow
                    </span>
                    <span className="font-['Inter'] text-[10px] font-semibold text-[#777587] uppercase tracking-wider">
                      Platform Admin
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900 cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Nav Options */}
              <ul className="flex flex-col gap-1.5">
                <li>
                  <button
                    onClick={() => {
                      setActiveTab('dashboard');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-semibold rounded-xl transition-all cursor-pointer min-h-[44px] ${
                      activeTab === 'dashboard'
                        ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                        : 'text-[#464555] hover:bg-[#f0f3ff]'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#3525cd]" />
                    <span>Global Dashboard</span>
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => {
                      setActiveTab('institutes');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-semibold rounded-xl transition-all cursor-pointer min-h-[44px] ${
                      activeTab === 'institutes'
                        ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                        : 'text-[#464555] hover:bg-[#f0f3ff]'
                    }`}
                  >
                    <Building2 className="w-4 h-4 text-[#3525cd]" />
                    <span>Institutes</span>
                    <span className="ml-auto bg-[#3525cd] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                      1,284
                    </span>
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => {
                      setActiveTab('users');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-semibold rounded-xl transition-all cursor-pointer min-h-[44px] ${
                      activeTab === 'users'
                        ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                        : 'text-[#464555] hover:bg-[#f0f3ff]'
                    }`}
                  >
                    <Users className="w-4 h-4 text-[#3525cd]" />
                    <span>Users & Coaches</span>
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => {
                      setActiveTab('financials');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-semibold rounded-xl transition-all cursor-pointer min-h-[44px] ${
                      activeTab === 'financials'
                        ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                        : 'text-[#464555] hover:bg-[#f0f3ff]'
                    }`}
                  >
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    <span>Financials & MRR</span>
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => {
                      setActiveTab('system');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-semibold rounded-xl transition-all cursor-pointer min-h-[44px] ${
                      activeTab === 'system'
                        ? 'bg-[#e2dfff] text-[#0f0069] border-l-4 border-[#3525cd]'
                        : 'text-[#464555] hover:bg-[#f0f3ff]'
                    }`}
                  >
                    <Sliders className="w-4 h-4 text-[#3525cd]" />
                    <span>System Config</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Mobile Footer Actions */}
            <div className="flex flex-col gap-2 border-t border-[#dce2f3] pt-4">
              {onSwitchToCoachPortal && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSwitchToCoachPortal();
                  }}
                  className="flex items-center gap-3 px-4 py-3 text-xs font-semibold text-[#3525cd] bg-[#f0f3ff] hover:bg-[#e2dfff] transition-colors rounded-xl cursor-pointer min-h-[44px]"
                >
                  <ShieldCheck className="w-4 h-4 text-[#3525cd]" />
                  <span>Coach Workspace</span>
                </button>
              )}

              {onSwitchToStudentPortal && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSwitchToStudentPortal();
                  }}
                  className="flex items-center gap-3 px-4 py-3 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors rounded-xl cursor-pointer min-h-[44px]"
                >
                  <GraduationCap className="w-4 h-4 text-emerald-600" />
                  <span>Student View Portal</span>
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBackToLanding();
                }}
                className="flex items-center gap-3 px-4 py-3 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors rounded-xl cursor-pointer min-h-[44px]"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-64 h-screen overflow-hidden w-full">
        {/* TopNavBar */}
        <header className="bg-white border-b border-[#dce2f3] flex justify-between items-center h-16 px-4 md:px-8 sticky top-0 z-30 shrink-0 gap-3">
          {/* Mobile Hamburger Icon */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-xl text-gray-700 hover:bg-[#f0f3ff] hover:text-[#3525cd] transition-colors md:hidden cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center border border-[#dce2f3] shrink-0"
            aria-label="Open mobile menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4 flex-1 max-w-xs md:max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#777587]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search platform, MRR..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#dce2f3] bg-[#f0f3ff] text-xs font-['Inter'] text-[#151c27] focus:border-[#3525cd] focus:ring-2 focus:ring-[#c3c0ff] outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setShowNotificationModal(!showNotificationModal)}
                className="relative p-2 text-[#464555] hover:text-[#3525cd] hover:bg-[#f0f3ff] rounded-full transition-all cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                title="System Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"></span>
              </button>

              <button
                onClick={() => alert('Platform Admin System Configuration Settings')}
                className="p-2 text-[#464555] hover:text-[#3525cd] hover:bg-[#f0f3ff] rounded-full transition-all cursor-pointer hidden sm:flex min-h-[44px] min-w-[44px] items-center justify-center"
                title="System Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>

            <div className="h-8 w-px bg-[#dce2f3] hidden sm:block"></div>

            <div className="flex items-center gap-2.5">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7gg9EG3vxAlfeyNz-MdKftUUGIWenkYcFdkiCjY5ZYj9-WjEKC57eflz45bkZkZRt-lv_1nJQDWpkfp-9b0qbZmgaklFPLk4inwpuwWbFLbwwjE921qH6_YQztW3BobwY0YkS6UBl5xqTpkzq7FOP39GR_fCwxXa5lBUqZks8zn8zFxAKEi_7y7POSwJAgO_IzLb8izvj3TFvX1S2kNu2x9OmDxycUAPbJNTAM-bHnDY69VwioE7k"
                alt="System Admin"
                className="w-9 h-9 rounded-full object-cover border-2 border-[#3525cd]/20 shrink-0"
              />
              <div className="text-left hidden lg:block">
                <span className="font-['Poppins'] text-xs font-semibold text-[#151c27] block leading-none">
                  System Admin
                </span>
                <span className="font-['Inter'] text-[10px] font-medium text-emerald-600 mt-0.5 block">
                  Root Security Mode
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Canvas Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#f9f9ff]">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="font-['Poppins'] text-2xl md:text-3xl font-bold text-[#151c27] flex items-center gap-2">
                  <span>Global Metrics</span>
                  <span className="text-xs bg-[#e2dfff] text-[#0f0069] px-2.5 py-1 rounded-full font-semibold">
                    Live Telemetry
                  </span>
                </h1>
                <p className="font-['Inter'] text-sm text-[#464555] mt-1">
                  Overview of CoachFlow platform health, subscriber institutes, and MRR growth.
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap gap-3">
                <button
                  onClick={() => {
                    triggerToast('Exporting global system telemetry report (CSV)...');
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#dce2f3] rounded-xl font-['Inter'] text-xs font-semibold text-[#151c27] hover:bg-[#f0f3ff] transition-colors shadow-2xs cursor-pointer min-h-[44px]"
                >
                  <Download className="w-4 h-4 text-[#777587]" />
                  <span>Export Report</span>
                </button>

                <button
                  onClick={() => setShowOnboardModal(true)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#3525cd] hover:bg-[#0f0069] rounded-xl font-['Inter'] text-xs font-semibold text-white transition-colors shadow-md shadow-[#3525cd]/20 cursor-pointer min-h-[44px]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Onboard Institute</span>
                </button>
              </div>
            </div>

            {/* Bento Grid: High-level Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Stat 1 */}
              <div className="bg-white p-6 rounded-2xl shadow-2xs border border-[#dce2f3] flex flex-col gap-3 hover:shadow-md transition-all">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="font-['Inter'] text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    +12%
                  </span>
                </div>
                <div>
                  <p className="font-['Inter'] text-xs font-semibold text-[#777587]">
                    Total Institutes
                  </p>
                  <h2 className="font-['Poppins'] text-3xl font-bold text-[#151c27] mt-1">
                    1,284
                  </h2>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="bg-white p-6 rounded-2xl shadow-2xs border border-[#dce2f3] flex flex-col gap-3 hover:shadow-md transition-all">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-[#e2dfff] text-[#3525cd] flex items-center justify-center font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="font-['Inter'] text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    +8.5%
                  </span>
                </div>
                <div>
                  <p className="font-['Inter'] text-xs font-semibold text-[#777587]">
                    Active Users & Students
                  </p>
                  <h2 className="font-['Poppins'] text-3xl font-bold text-[#151c27] mt-1">
                    45.2k
                  </h2>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="bg-white p-6 rounded-2xl shadow-2xs border border-[#dce2f3] flex flex-col gap-3 hover:shadow-md transition-all">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="font-['Inter'] text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    +24%
                  </span>
                </div>
                <div>
                  <p className="font-['Inter'] text-xs font-semibold text-[#777587]">
                    Platform Revenue (MRR)
                  </p>
                  <h2 className="font-['Poppins'] text-3xl font-bold text-[#151c27] mt-1">
                    $842k
                  </h2>
                </div>
              </div>

              {/* Stat 4 */}
              <div className="bg-white p-6 rounded-2xl shadow-2xs border border-[#dce2f3] flex flex-col gap-3 hover:shadow-md transition-all">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                    <TrendingDown className="w-5 h-5" />
                  </div>
                  <span className="font-['Inter'] text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-0.5 rounded-full">
                    -2.1%
                  </span>
                </div>
                <div>
                  <p className="font-['Inter'] text-xs font-semibold text-[#777587]">
                    Churn Rate
                  </p>
                  <h2 className="font-['Poppins'] text-3xl font-bold text-[#151c27] mt-1">
                    1.4%
                  </h2>
                </div>
              </div>
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue Growth Chart */}
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-2xs border border-[#dce2f3]">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="font-['Poppins'] text-lg font-bold text-[#151c27]">
                      Revenue Growth ($ MRR)
                    </h3>
                    <p className="font-['Inter'] text-xs text-[#777587]">
                      Monthly recurring revenue trajectory across all onboarded institutes
                    </p>
                  </div>
                  <select
                    value={selectedTimeframe}
                    onChange={(e) => setSelectedTimeframe(e.target.value)}
                    className="bg-[#f0f3ff] border border-[#dce2f3] rounded-xl font-['Inter'] text-xs font-semibold py-1.5 px-3 focus:outline-none cursor-pointer"
                  >
                    <option>Last 12 Months</option>
                    <option>Year to Date</option>
                    <option>Q3 2024</option>
                  </select>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3525cd" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3525cd" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f8" />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#777587' }} />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 11, fill: '#777587' }}
                        tickFormatter={(v) => `$${v / 1000}k`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#151c27',
                          borderRadius: '12px',
                          color: '#fff',
                          border: 'none',
                          fontSize: '12px',
                        }}
                        formatter={(val) => [`$${Number(val).toLocaleString()}`, 'MRR']}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#3525cd"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Plan Distribution Chart */}
              <div className="bg-white p-6 rounded-2xl shadow-2xs border border-[#dce2f3] flex flex-col justify-between">
                <div>
                  <h3 className="font-['Poppins'] text-lg font-bold text-[#151c27] mb-1">
                    Plan Distribution
                  </h3>
                  <p className="font-['Inter'] text-xs text-[#777587] mb-4">
                    Tier subscription share across active accounts
                  </p>
                </div>

                <div className="h-48 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={PLAN_DISTRIBUTION}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {PLAN_DISTRIBUTION.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#151c27',
                          borderRadius: '10px',
                          color: '#fff',
                          border: 'none',
                          fontSize: '12px',
                        }}
                        formatter={(val) => [`${val}%`, 'Share']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2 mt-2 pt-3 border-t border-[#dce2f3]">
                  {PLAN_DISTRIBUTION.map((item) => (
                    <div key={item.name} className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full inline-block"
                          style={{ backgroundColor: item.color }}
                        ></span>
                        <span className="font-semibold text-[#151c27]">{item.name}</span>
                      </div>
                      <span className="font-bold text-[#3525cd]">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Coaching Management Table */}
            <div className="bg-white rounded-2xl shadow-2xs border border-[#dce2f3] overflow-hidden">
              <div className="p-6 border-b border-[#dce2f3] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white">
                <div>
                  <h3 className="font-['Poppins'] text-lg font-bold text-[#151c27]">
                    Recent Institute Registrations
                  </h3>
                  <p className="font-['Inter'] text-xs text-[#777587]">
                    Manage, review and configure onboarded coaching centers
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Status Filter */}
                  <div className="flex bg-[#f0f3ff] rounded-xl p-1 border border-[#dce2f3] overflow-x-auto max-w-full">
                    {(['All', 'Active', 'Pending Review', 'Suspended'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => setStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          statusFilter === st
                            ? 'bg-white text-[#3525cd] shadow-2xs'
                            : 'text-[#777587] hover:text-[#151c27]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="bg-[#f0f3ff] font-['Inter'] text-xs font-semibold text-[#777587] border-b border-[#dce2f3]">
                      <th className="py-3 px-6">Institute Name</th>
                      <th className="py-3 px-6">Owner</th>
                      <th className="py-3 px-6">Plan</th>
                      <th className="py-3 px-6">MRR</th>
                      <th className="py-3 px-6">Status</th>
                      <th className="py-3 px-6">Registered Date</th>
                      <th className="py-3 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="font-['Inter'] text-xs text-[#151c27] divide-y divide-[#dce2f3]">
                    {filteredInstitutes.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-[#777587]">
                          No institutes matching your query.
                        </td>
                      </tr>
                    ) : (
                      filteredInstitutes.map((inst) => (
                        <tr
                          key={inst.id}
                          className="hover:bg-[#f0f3ff]/60 transition-colors group cursor-pointer"
                        >
                          <td className="py-4 px-6 font-medium">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-9 h-9 rounded-xl ${inst.badgeBg} ${inst.badgeText} flex items-center justify-center font-bold text-sm shrink-0`}
                              >
                                {inst.initials}
                              </div>
                              <div>
                                <span className="font-bold text-[#151c27] block">
                                  {inst.name}
                                </span>
                                <span className="text-[11px] text-[#777587] font-mono">
                                  {inst.studentsCount} Students
                                </span>
                              </div>
                            </div>
                          </td>

                          <td className="py-4 px-6">
                            <div>
                              <span className="font-semibold text-[#151c27] block">
                                {inst.owner}
                              </span>
                              <span className="text-[11px] text-[#777587]">{inst.email}</span>
                            </div>
                          </td>

                          <td className="py-4 px-6">
                            <span className="font-semibold px-2.5 py-1 rounded-md bg-[#f0f3ff] text-[#3525cd] border border-[#3525cd]/20">
                              {inst.plan}
                            </span>
                          </td>

                          <td className="py-4 px-6 font-bold text-emerald-700 font-mono">
                            {inst.mrr}
                          </td>

                          <td className="py-4 px-6">
                            {inst.status === 'Active' && (
                              <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                                Active
                              </span>
                            )}
                            {inst.status === 'Pending Review' && (
                              <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1">
                                <Clock className="w-3 h-3 text-amber-600" />
                                Pending Review
                              </span>
                            )}
                            {inst.status === 'Suspended' && (
                              <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1">
                                <Ban className="w-3 h-3 text-rose-600" />
                                Suspended
                              </span>
                            )}
                          </td>

                          <td className="py-4 px-6 text-[#777587] font-medium">
                            {inst.registeredDate}
                          </td>

                          <td className="py-4 px-6 text-right relative">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => setSelectedInstituteDetails(inst)}
                                className="p-1.5 text-[#777587] hover:text-[#3525cd] hover:bg-[#e2dfff] rounded-lg transition-colors"
                                title="View Details"
                              >
                                <Eye className="w-4 h-4" />
                              </button>

                              <button
                                onClick={() =>
                                  setActiveActionMenuId(
                                    activeActionMenuId === inst.id ? null : inst.id
                                  )
                                }
                                className="p-1.5 text-[#777587] hover:text-[#151c27] hover:bg-gray-100 rounded-lg transition-colors"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Dropdown Action Menu */}
                            {activeActionMenuId === inst.id && (
                              <div className="absolute right-6 top-12 z-20 w-48 bg-white rounded-xl shadow-xl border border-[#dce2f3] py-2 text-left animate-in fade-in zoom-in-95">
                                <button
                                  onClick={() => setSelectedInstituteDetails(inst)}
                                  className="w-full px-4 py-2 text-xs font-semibold text-[#151c27] hover:bg-[#f0f3ff] flex items-center gap-2 cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5 text-[#3525cd]" />
                                  <span>Full Details</span>
                                </button>

                                <button
                                  onClick={() => handleToggleStatus(inst.id, inst.status)}
                                  className="w-full px-4 py-2 text-xs font-semibold text-[#151c27] hover:bg-[#f0f3ff] flex items-center gap-2 cursor-pointer"
                                >
                                  <Ban className="w-3.5 h-3.5 text-rose-600" />
                                  <span>
                                    {inst.status === 'Active' ? 'Suspend Institute' : 'Activate Institute'}
                                  </span>
                                </button>

                                <button
                                  onClick={() => {
                                    setActiveActionMenuId(null);
                                    triggerToast(`Configuration email sent to ${inst.email}`);
                                  }}
                                  className="w-full px-4 py-2 text-xs font-semibold text-[#151c27] hover:bg-[#f0f3ff] flex items-center gap-2 cursor-pointer"
                                >
                                  <Sliders className="w-3.5 h-3.5 text-purple-600" />
                                  <span>Send Config Token</span>
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Onboard Institute Modal */}
      {showOnboardModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#dce2f3] space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center border-b border-[#dce2f3] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#3525cd] text-white flex items-center justify-center font-bold">
                  <Building2 className="w-4 h-4" />
                </div>
                <h3 className="font-['Poppins'] font-bold text-lg text-[#151c27]">
                  Onboard New Institute
                </h3>
              </div>
              <button
                onClick={() => setShowOnboardModal(false)}
                className="text-[#777587] hover:text-[#151c27] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleOnboardSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#151c27] mb-1">
                  Institute / Academy Name *
                </label>
                <input
                  type="text"
                  required
                  value={newInstName}
                  onChange={(e) => setNewInstName(e.target.value)}
                  placeholder="e.g. Apex Learning Hub"
                  className="w-full p-2.5 border border-[#c7c4d8] rounded-xl text-xs font-['Inter'] text-[#151c27] outline-none focus:border-[#3525cd]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#151c27] mb-1">
                  Owner / Principal Name *
                </label>
                <input
                  type="text"
                  required
                  value={newInstOwner}
                  onChange={(e) => setNewInstOwner(e.target.value)}
                  placeholder="e.g. Dr. Rajesh Kumar"
                  className="w-full p-2.5 border border-[#c7c4d8] rounded-xl text-xs font-['Inter'] text-[#151c27] outline-none focus:border-[#3525cd]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#151c27] mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={newInstEmail}
                  onChange={(e) => setNewInstEmail(e.target.value)}
                  placeholder="admin@institute.com"
                  className="w-full p-2.5 border border-[#c7c4d8] rounded-xl text-xs font-['Inter'] text-[#151c27] outline-none focus:border-[#3525cd]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#151c27] mb-1">
                  Subscription Tier Plan
                </label>
                <select
                  value={newInstPlan}
                  onChange={(e) => setNewInstPlan(e.target.value as any)}
                  className="w-full p-2.5 border border-[#c7c4d8] rounded-xl text-xs font-['Inter'] text-[#151c27] outline-none focus:border-[#3525cd]"
                >
                  <option value="Starter">Starter ($499/mo)</option>
                  <option value="Professional">Professional ($1,500/mo)</option>
                  <option value="Enterprise">Enterprise ($3,500/mo)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#dce2f3]">
                <button
                  type="button"
                  onClick={() => setShowOnboardModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#464555] hover:bg-[#f0f3ff] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#3525cd] hover:bg-[#0f0069] text-white shadow-md cursor-pointer"
                >
                  Provision Institute
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Institute Details Drawer / Modal */}
      {selectedInstituteDetails && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#dce2f3] space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center border-b border-[#dce2f3] pb-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl ${selectedInstituteDetails.badgeBg} ${selectedInstituteDetails.badgeText} flex items-center justify-center font-bold text-lg`}
                >
                  {selectedInstituteDetails.initials}
                </div>
                <div>
                  <h3 className="font-['Poppins'] font-bold text-base text-[#151c27]">
                    {selectedInstituteDetails.name}
                  </h3>
                  <p className="text-xs text-[#777587] font-mono">
                    ID: {selectedInstituteDetails.id}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedInstituteDetails(null)}
                className="text-[#777587] hover:text-[#151c27] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs font-['Inter']">
              <div className="p-3 bg-[#f0f3ff] rounded-xl border border-[#dce2f3] space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#777587]">Owner Name:</span>
                  <span className="font-bold text-[#151c27]">
                    {selectedInstituteDetails.owner}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777587]">Owner Email:</span>
                  <span className="font-semibold text-[#3525cd]">
                    {selectedInstituteDetails.email}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777587]">Current Plan:</span>
                  <span className="font-bold text-[#151c27]">
                    {selectedInstituteDetails.plan}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777587]">Monthly Revenue (MRR):</span>
                  <span className="font-bold text-emerald-700">
                    {selectedInstituteDetails.mrr}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777587]">Enrolled Students:</span>
                  <span className="font-bold text-[#151c27]">
                    {selectedInstituteDetails.studentsCount}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777587]">Registration Date:</span>
                  <span className="font-medium text-[#151c27]">
                    {selectedInstituteDetails.registeredDate}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-[#dce2f3]">
              <button
                onClick={() => {
                  handleToggleStatus(
                    selectedInstituteDetails.id,
                    selectedInstituteDetails.status
                  );
                  setSelectedInstituteDetails(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                  selectedInstituteDetails.status === 'Active'
                    ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                    : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                }`}
              >
                {selectedInstituteDetails.status === 'Active'
                  ? 'Suspend Account'
                  : 'Activate Account'}
              </button>

              <button
                onClick={() => setSelectedInstituteDetails(null)}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#151c27] text-white hover:bg-black cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Drawer */}
      {showNotificationModal && (
        <div className="fixed top-16 right-8 z-50 bg-white rounded-2xl w-80 p-4 shadow-2xl border border-[#dce2f3] space-y-3 animate-in fade-in slide-in-from-top-2">
          <div className="flex justify-between items-center border-b border-[#dce2f3] pb-2">
            <h4 className="font-['Poppins'] font-bold text-xs text-[#151c27]">
              Platform Admin Telemetry Alerts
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
              <p className="font-semibold text-[#151c27]">New Enterprise Onboarding</p>
              <p className="text-[11px] text-[#464555]">
                Quantum Skills Academy completed SSO setup ($5.4k MRR).
              </p>
              <span className="text-[9px] text-[#777587] block mt-1">15 mins ago</span>
            </div>

            <div className="p-2.5 bg-white rounded-xl border border-[#dce2f3]">
              <p className="font-semibold text-[#151c27]">System Health Check</p>
              <p className="text-[11px] text-[#464555]">
                Database response latency is 12ms (99.99% SLA).
              </p>
              <span className="text-[9px] text-[#777587] block mt-1">1 hour ago</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
