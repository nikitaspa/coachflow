import React, { useState } from 'react';
import {
  INITIAL_STUDENTS,
  INITIAL_BOOKINGS,
  INITIAL_ATTENDANCE,
} from '../data/mockData';
import { Student, Booking, AttendanceRecord } from '../types';
import {
  School,
  LayoutDashboard,
  Users,
  BookOpen,
  IndianRupee,
  Share2,
  UserCheck,
  Calendar as CalendarIcon,
  FileText,
  MessageSquare,
  ShieldAlert,
  HelpCircle,
  Search,
  Bell,
  Settings,
  Download,
  Plus,
  TrendingUp,
  Clock,
  UserPlus,
  BarChart2,
  Send,
  MoreVertical,
  Zap,
  QrCode,
  Smartphone,
  Bot,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ArrowLeft,
  X,
  Menu,
  CreditCard,
  Building,
  Check,
  Sparkles,
  Filter,
  Mail,
  Phone,
  Wallet,
  ArrowRight,
  Image as ImageIcon,
  Layers,
  PlusCircle,
  ArrowUpDown,
  Edit,
} from 'lucide-react';

export interface CourseItem {
  id: string;
  title: string;
  category: 'Leadership' | 'Technical' | 'Soft Skills' | 'Draft';
  description: string;
  image?: string;
  modulesCount: number;
  enrolledStudentsCount: number;
  isDraft?: boolean;
}

const INITIAL_COURSES: CourseItem[] = [
  {
    id: 'c-1',
    title: 'Executive Leadership Masterclass',
    category: 'Leadership',
    description: 'Advanced strategies for C-suite executives focusing on resilient leadership and agile decision making in volatile markets.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAlEYRhNtgbt3x6zVsyL3scpSLYKYXaGLpOLrPAf9MoZyrQ0z9uBtmYFISiiu6M7c-PDhDsBNbAuJcXULms8INIyygwx6wmhrwFxEGLxiYFjBQQ1IXp_GAkslpkvEZHb0ukxW3_qQu9gttFGWFaU1AALRPqckWpvJA2zU9SGJB-WG4WXYKquVcz49DVXmM5JrB3f2gOfl4NDE_MlTgh51lI9JTakx5leiIPwHuDJLtiiNfFDGplaGE',
    modulesCount: 12,
    enrolledStudentsCount: 342,
    isDraft: false,
  },
  {
    id: 'c-2',
    title: 'Full-Stack Architecture 2024',
    category: 'Technical',
    description: 'Comprehensive guide to modern system design, microservices, and deploying scalable applications using React and Node.js.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4icfSUxkantX4vNAHZX8H3zc98YmLVAlKOmevmPlYugvYlfpPZ84u7D2KqZppCiYh9WbWsAtw_jt7q7_019uUIZeTyrSUAKKnzSt1b6IRmKIq9oeSF8HB2Z1-_ZWKc90zDlhDtvGuwRZoFws2xJlZ3E9JtO73kRXIIQgqPzYL-v1ADyoThUxzJiMVWRCgeYJvmeP46Zcvj2lHhS_vndNnMn3Vu1qspIFaqUPL5WePvQzkPhKyDWxY',
    modulesCount: 24,
    enrolledStudentsCount: 891,
    isDraft: false,
  },
  {
    id: 'c-3',
    title: 'Mastering Communication',
    category: 'Soft Skills',
    description: 'Learn to articulate ideas clearly, negotiate effectively, and build lasting professional relationships in any environment.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3UG347ecX852hd2iCr2DZnQSYQnepUJm5o8hsUZa9RKaM7WfobjnoEQ0q62VyXi2MO0_uHF3IGMDVi0I6sRQOKLjreRmQJwn6kBNIc66NWZyzF-OFIBBmr3R-5pNzkxdad-xh8Y090I5zSkfCBXxFOB2PKFVMIrIavM7Wu7Zn0Cx0i-qVeTI4tKqccRI49nJOsnix_Vp3YKQdCGV9FIy9MN5E9B0j3rs4nMx93zDkqW9cEqVfDkBD',
    modulesCount: 8,
    enrolledStudentsCount: 1204,
    isDraft: false,
  },
  {
    id: 'c-4',
    title: 'Data Science Fundamentals',
    category: 'Draft',
    description: 'Course content currently under development. Introduction to Python, Pandas, and basic machine learning concepts.',
    modulesCount: 0,
    enrolledStudentsCount: 0,
    isDraft: true,
  },
];

interface DashboardViewProps {
  onBackToLanding: () => void;
  onSwitchToStudentPortal?: () => void;
  defaultTab?: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onBackToLanding,
  onSwitchToStudentPortal,
  defaultTab = 'overview',
}) => {
  const [activeTab, setActiveTab] = useState<string>(defaultTab);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Notifications State
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 'n1', title: 'New Admission', desc: 'Arjun Sharma enrolled in Advanced Java', time: '10m ago', unread: true },
    { id: 'n2', title: 'Fee Payment Received', desc: 'Manoj Verma paid ₹15,000 via UPI', time: '1h ago', unread: true },
    { id: 'n3', title: 'Attendance Alert', desc: '3 students missed Weekend W2 batch', time: '3h ago', unread: false },
  ]);

  // Student Directory Filter & Modal States
  const [studentDirectorySearch, setStudentDirectorySearch] = useState('');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('All Courses');
  const [selectedBatchFilter, setSelectedBatchFilter] = useState('All Batches');
  const [selectedFeeFilter, setSelectedFeeFilter] = useState('Fee Status');
  const [selectedStudentForProfile, setSelectedStudentForProfile] = useState<Student | null>(null);
  const [profileTab, setProfileTab] = useState<'overview' | 'fees' | 'attendance' | 'performance' | 'documents'>('overview');
  const [studentListPage, setStudentListPage] = useState(1);

  // Modal States
  const [showAdmissionModal, setShowAdmissionModal] = useState(false);
  const [showNoticeModal, setShowNoticeModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Reminders Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Admission Form State
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentCourse, setNewStudentCourse] = useState('Full Stack Web');
  const [newStudentBatch, setNewStudentBatch] = useState('Morning B1');
  const [newStudentFee, setNewStudentFee] = useState('18,000');

  // New Notice Form State
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeBatch, setNoticeBatch] = useState('All Batches');

  // Course Library State
  const [courses, setCourses] = useState<CourseItem[]>(INITIAL_COURSES);
  const [courseSearchQuery, setCourseSearchQuery] = useState('');
  const [courseCategoryFilter, setCourseCategoryFilter] = useState('All Categories');
  const [courseSortOption, setCourseSortOption] = useState('Most Popular');

  // New Course Form State
  const [courseTitle, setCourseTitle] = useState('');
  const [courseFee, setCourseFee] = useState('');
  const [courseDuration, setCourseDuration] = useState('3 Months');
  const [courseCategory, setCourseCategory] = useState<'Leadership' | 'Technical' | 'Soft Skills' | 'Draft'>('Leadership');
  const [courseDescription, setCourseDescription] = useState('');

  // Finance Tab State
  const [revenueTimeRange, setRevenueTimeRange] = useState('Last 12 Months');

  // Churn AI State
  const [selectedStudentForChurn, setSelectedStudentForChurn] = useState<Student>(
    INITIAL_STUDENTS[1]
  );
  const [isAnalyzingChurn, setIsAnalyzingChurn] = useState(false);
  const [churnAnalysisResult, setChurnAnalysisResult] = useState<any>(null);

  // New Booking State
  const [newBookingStudent, setNewBookingStudent] = useState('');
  const [newBookingTime, setNewBookingTime] = useState('3:00 PM');
  const [newBookingDate, setNewBookingDate] = useState('Tomorrow');

  // AI Assistant Chat State
  const [chatMessages, setChatMessages] = useState<
    { role: 'user' | 'assistant'; text: string }[]
  >([
    {
      role: 'assistant',
      text: 'Hello Director Vikram! I am your CoachFlow AI Assistant. How can I help you analyze institute growth, send fee reminders, or review batch performance today?',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isSendingChat, setIsSendingChat] = useState(false);

  // QR Scan Simulator State
  const [qrScanning, setQrScanning] = useState(false);
  const [qrSuccessMessage, setQrSuccessMessage] = useState('');

  // Mobile App Simulator State
  const [mobileScreen, setMobileScreen] = useState<'chat' | 'notifications' | 'financials'>('chat');
  const [mobileMessageInput, setMobileMessageInput] = useState('');
  const [mobileChatHistory, setMobileChatHistory] = useState([
    { sender: 'Rohan', text: 'Namaste Director Sir, I submitted my Organic Chemistry test.', time: '10:14 AM' },
    { sender: 'Coach', text: 'Great work Rohan! Evaluated your paper, excellent 92% score.', time: '10:16 AM' },
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Handle New Admission Submit
  const handleCreateAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;

    const newStudent: Student = {
      id: `s-${Date.now()}`,
      name: newStudentName,
      avatar: `https://images.unsplash.com/photo-${1534528741775 + (students.length * 100)}?w=150&auto=format&fit=crop&q=80`,
      program: newStudentCourse,
      attendanceRate: 100,
      engagementScore: 90,
      lastSessionDaysAgo: 0,
      churnRiskScore: 12,
      riskLevel: 'Low',
      notes: 'Newly admitted student via Director Portal.',
      nextSession: 'Tomorrow, 10:00 AM',
    };

    setStudents([newStudent, ...students]);
    setShowAdmissionModal(false);
    setNewStudentName('');
    showToast(`Successfully enrolled ${newStudent.name} in ${newStudentCourse}!`);
  };

  // Handle Send Notice Submit
  const handleSendNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim()) return;

    setShowNoticeModal(false);
    setNoticeTitle('');
    setNoticeContent('');
    showToast(`Notice broadcasted to ${noticeBatch} students via SMS & Mobile App!`);
  };

  // Handle Create Course
  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle.trim()) return;

    const newCourseItem: CourseItem = {
      id: `c-${Date.now()}`,
      title: courseTitle,
      category: courseCategory,
      description: courseDescription || 'Comprehensive curriculum for coaching students.',
      image: courseCategory === 'Leadership'
        ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAlEYRhNtgbt3x6zVsyL3scpSLYKYXaGLpOLrPAf9MoZyrQ0z9uBtmYFISiiu6M7c-PDhDsBNbAuJcXULms8INIyygwx6wmhrwFxEGLxiYFjBQQ1IXp_GAkslpkvEZHb0ukxW3_qQu9gttFGWFaU1AALRPqckWpvJA2zU9SGJB-WG4WXYKquVcz49DVXmM5JrB3f2gOfl4NDE_MlTgh51lI9JTakx5leiIPwHuDJLtiiNfFDGplaGE'
        : 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4icfSUxkantX4vNAHZX8H3zc98YmLVAlKOmevmPlYugvYlfpPZ84u7D2KqZppCiYh9WbWsAtw_jt7q7_019uUIZeTyrSUAKKnzSt1b6IRmKIq9oeSF8HB2Z1-_ZWKc90zDlhDtvGuwRZoFws2xJlZ3E9JtO73kRXIIQgqPzYL-v1ADyoThUxzJiMVWRCgeYJvmeP46Zcvj2lHhS_vndNnMn3Vu1qspIFaqUPL5WePvQzkPhKyDWxY',
      modulesCount: 10,
      enrolledStudentsCount: 0,
      isDraft: courseCategory === 'Draft',
    };

    setCourses([newCourseItem, ...courses]);
    setShowCourseModal(false);
    setCourseTitle('');
    setCourseFee('');
    setCourseDescription('');
    showToast(`Course "${courseTitle}" created successfully!`);
  };

  const filteredAndSortedCourses = courses
    .filter((c) => {
      const matchesSearch =
        c.title.toLowerCase().includes(courseSearchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(courseSearchQuery.toLowerCase());
      const matchesCategory =
        courseCategoryFilter === 'All Categories' || c.category === courseCategoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (courseSortOption === 'Most Popular') {
        return b.enrolledStudentsCount - a.enrolledStudentsCount;
      }
      if (courseSortOption === 'A-Z') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

  // Handle Churn Analysis API Call
  const handleRunChurnAnalysis = async (student: Student) => {
    setSelectedStudentForChurn(student);
    setIsAnalyzingChurn(true);
    setChurnAnalysisResult(null);

    try {
      const res = await fetch('/api/ai/analyze-churn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: student.name,
          attendanceRate: student.attendanceRate,
          lastSessionDaysAgo: student.lastSessionDaysAgo,
          engagementScore: student.engagementScore,
          notes: student.notes,
        }),
      });

      const data = await res.json();
      setChurnAnalysisResult(data);

      if (data.churnRiskScore !== undefined) {
        setStudents((prev) =>
          prev.map((s) =>
            s.id === student.id
              ? {
                  ...s,
                  churnRiskScore: data.churnRiskScore,
                  riskLevel: data.riskLevel || (data.churnRiskScore > 60 ? 'High' : 'Low'),
                }
              : s
          )
        );
      }
    } catch (err) {
      console.error('Error analyzing churn:', err);
    } finally {
      setIsAnalyzingChurn(false);
    }
  };

  // Handle New Booking
  const handleAddBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookingStudent) return;

    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      studentName: newBookingStudent,
      time: newBookingTime,
      date: newBookingDate,
      type: '1-on-1 AI Scheduled Session',
      status: 'Confirmed',
      location: 'CoachFlow Video Hub',
    };

    setBookings([newBooking, ...bookings]);
    setShowBookingModal(false);
    setNewBookingStudent('');
    showToast(`Session booked for ${newBookingStudent}`);
  };

  // Handle QR Check-in Simulator
  const handleSimulateQRScan = (studentName: string) => {
    setQrScanning(true);
    setQrSuccessMessage('');

    setTimeout(() => {
      setQrScanning(false);
      const newRecord: AttendanceRecord = {
        id: `a-${Date.now()}`,
        studentName,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        method: 'QR Scan',
        status: 'Present',
        sessionNote: 'Check-in verified via CoachFlow Mobile QR code.',
      };
      setAttendance([newRecord, ...attendance]);
      setQrSuccessMessage(`Successfully checked in ${studentName}!`);
    }, 1000);
  };

  // Handle AI Chat
  const handleSendAIChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isSendingChat) return;

    const userText = chatInput.trim();
    setChatMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setChatInput('');
    setIsSendingChat(true);

    try {
      const res = await fetch('/api/ai/coach-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          context: {
            activeClientsCount: students.length,
            highRiskClients: students.filter((s) => s.riskLevel === 'High').map((s) => s.name),
          },
        }),
      });

      const data = await res.json();
      setChatMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data.reply || 'Analysis complete.' },
      ]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'I encountered an issue connecting to the AI engine. Please verify your connection.' },
      ]);
    } finally {
      setIsSendingChat(false);
    }
  };

  // Mobile chat send
  const handleSendMobileMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobileMessageInput.trim()) return;
    setMobileChatHistory([
      ...mobileChatHistory,
      {
        sender: 'Coach',
        text: mobileMessageInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setMobileMessageInput('');
  };

  // Handle Export Data
  const handleExportData = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Name,Course,Status,Attendance\n"
      + students.map(e => `${e.name},${e.program},${e.riskLevel},${e.attendanceRate}%`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "coachflow_student_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Student data exported to CSV!");
  };

  return (
    <div className="bg-[#f9f9ff] text-[#151c27] font-['Inter'] min-h-screen flex selection:bg-[#4f46e5] selection:text-white w-full">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-[#3525cd] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
          <Sparkles className="w-5 h-5 text-amber-300" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* SideNavBar (Desktop) */}
      <aside className="w-64 h-screen fixed left-0 top-0 bg-white border-r border-[#dce2f3] flex flex-col justify-between py-6 z-40 hidden md:flex font-['Inter'] shadow-2xs">
        <div>
          {/* Logo & Header */}
          <div className="px-5 mb-8 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#3525cd] rounded-xl flex items-center justify-center text-white shadow-md shadow-[#3525cd]/20">
              <School className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-['Poppins'] text-lg font-bold text-[#3525cd] leading-tight">
                Coaching Portal
              </h1>
              <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                Management Suite
              </p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-1 px-3 text-sm font-medium">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'overview'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('students')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'students'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <Users className="w-5 h-5" />
              <span>Students</span>
            </button>

            <button
              onClick={() => setActiveTab('courses')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'courses'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>Courses</span>
            </button>

            <button
              onClick={() => setActiveTab('finance')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'finance'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <IndianRupee className="w-5 h-5" />
              <span>Finance</span>
            </button>

            <button
              onClick={() => setActiveTab('referrals')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'referrals'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <Share2 className="w-5 h-5" />
              <span>Referrals</span>
            </button>

            <button
              onClick={() => setActiveTab('staff')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'staff'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <UserCheck className="w-5 h-5" />
              <span>Staff</span>
            </button>

            <button
              onClick={() => setActiveTab('attendance')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'attendance'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <QrCode className="w-5 h-5" />
              <span>Attendance</span>
            </button>

            <button
              onClick={() => setActiveTab('churn')}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'churn'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-amber-600" />
                <span>AI Churn Risk</span>
              </div>
              <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                1 Alert
              </span>
            </button>

            <button
              onClick={() => setActiveTab('mobile')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'mobile'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <Smartphone className="w-5 h-5" />
              <span>Mobile App</span>
            </button>

            <button
              onClick={() => setActiveTab('ai-chat')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'ai-chat'
                  ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                  : 'text-[#464555] hover:bg-[#e2e8f8]'
              }`}
            >
              <Bot className="w-5 h-5" />
              <span>AI Assistant</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-[#dce2f3] pt-4 px-3 flex flex-col gap-1 text-sm font-medium">
          {onSwitchToStudentPortal && (
            <button
              onClick={onSwitchToStudentPortal}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors cursor-pointer text-left font-semibold border border-emerald-200"
            >
              <Users className="w-5 h-5 text-emerald-600" />
              <span>Student View Portal</span>
            </button>
          )}

          <button
            onClick={onBackToLanding}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-gray-600 hover:bg-[#e2e8f8] hover:text-[#3525cd] transition-colors cursor-pointer text-left"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Landing</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Navigation (Coach View) */}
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
                  <div className="w-10 h-10 bg-[#3525cd] rounded-xl flex items-center justify-center text-white shadow-md shadow-[#3525cd]/20">
                    <School className="w-6 h-6" />
                  </div>
                  <div>
                    <h1 className="font-['Poppins'] text-base font-bold text-[#3525cd] leading-tight">
                      Coaching Portal
                    </h1>
                    <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      Management Suite
                    </p>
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

              {/* Mobile Nav Links */}
              <nav className="flex flex-col gap-1.5 text-sm font-medium">
                <button
                  onClick={() => {
                    setActiveTab('overview');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'overview'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('students');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'students'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <Users className="w-5 h-5" />
                  <span>Students</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('courses');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'courses'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Courses</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('finance');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'finance'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <IndianRupee className="w-5 h-5" />
                  <span>Finance</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('referrals');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'referrals'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <Share2 className="w-5 h-5" />
                  <span>Referrals</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('staff');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'staff'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <UserCheck className="w-5 h-5" />
                  <span>Staff</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('attendance');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'attendance'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <QrCode className="w-5 h-5" />
                  <span>Attendance</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('churn');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'churn'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-amber-600" />
                    <span>AI Churn Risk</span>
                  </div>
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                    1 Alert
                  </span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('mobile');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'mobile'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <Smartphone className="w-5 h-5" />
                  <span>Mobile App</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('ai-chat');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all cursor-pointer text-left min-h-[44px] ${
                    activeTab === 'ai-chat'
                      ? 'bg-[#e2dfff] text-[#0f0069] font-semibold border-l-4 border-[#3525cd]'
                      : 'text-[#464555] hover:bg-[#e2e8f8]'
                  }`}
                >
                  <Bot className="w-5 h-5" />
                  <span>AI Assistant</span>
                </button>
              </nav>
            </div>

            {/* Mobile Footer Actions */}
            <div className="border-t border-[#dce2f3] pt-4 flex flex-col gap-2">
              {onSwitchToStudentPortal && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSwitchToStudentPortal();
                  }}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors cursor-pointer text-left font-semibold border border-emerald-200 min-h-[44px]"
                >
                  <Users className="w-5 h-5 text-emerald-600" />
                  <span>Student View Portal</span>
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBackToLanding();
                }}
                className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-gray-600 hover:bg-[#e2e8f8] hover:text-[#3525cd] transition-colors cursor-pointer text-left font-semibold min-h-[44px]"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Landing</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* TopNavBar */}
        <header className="h-16 px-4 md:px-6 bg-white border-b border-[#dce2f3] flex justify-between items-center sticky top-0 z-30 shadow-2xs gap-3">
          {/* Mobile Hamburger Icon */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-xl text-gray-700 hover:bg-[#f0f3ff] hover:text-[#3525cd] transition-colors md:hidden cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center border border-[#dce2f3] shrink-0"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-xs sm:max-w-xl">
            <div className="relative flex items-center w-full h-10 rounded-xl bg-[#f0f3ff] overflow-hidden border border-transparent focus-within:border-[#3525cd]">
              <div className="grid place-items-center h-full w-10 sm:w-12 text-gray-400 shrink-0">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search students, courses..."
                className="h-full w-full outline-none text-xs sm:text-sm bg-transparent pr-4 text-[#151c27] placeholder-gray-400 font-['Inter']"
              />
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-4 ml-auto font-medium text-sm">
            <button
              onClick={() => showToast('CoachFlow 24/7 AI Director Support is Active.')}
              className="hidden sm:flex items-center gap-1.5 text-gray-600 hover:text-[#3525cd] transition-colors cursor-pointer"
            >
              <HelpCircle className="w-5 h-5" />
              <span>Help</span>
            </button>

            {/* Notifications Button & Popup */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="text-gray-600 hover:text-[#3525cd] transition-colors cursor-pointer p-1.5 rounded-lg relative"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 space-y-3 z-50">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                    <h4 className="font-bold text-gray-900 text-sm">Notifications</h4>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-xs text-gray-400 hover:text-gray-600"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-2.5 bg-gray-50 rounded-xl text-xs space-y-1">
                        <div className="flex items-center justify-between font-bold text-gray-900">
                          <span>{n.title}</span>
                          <span className="text-[10px] text-gray-400">{n.time}</span>
                        </div>
                        <p className="text-gray-600">{n.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('Settings saved successfully.')}
              className="text-gray-600 hover:text-[#3525cd] transition-colors cursor-pointer p-1.5 rounded-lg"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-3 pl-4 border-l border-[#dce2f3] ml-2">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4laXTtLLwzmmIR-U7FZEwdS8xXE6cci5YKSiQh-l9qAMMNXjIZD_hfQtid5uUYgGJ_lvnjKYYYkxrbaYXQwhyGlnXHqXYhk6Msd5e9YIxlmtBHm9hQhHoYUrgEiVBL2vI3HUdCojdlgTJy-MhQWUmXs5--gaqNMXHbvVbTKUfm94AUqW5c7N4ccISOZuGdtoKzGgRkoV0oW-NR3Y1tPlGKLR8qmZtOrGKDTcwJV1bysEOZofL20TY"
                alt="Director Vikram Singh"
                className="w-9 h-9 rounded-full object-cover border border-[#3525cd]/30"
              />
              <div className="hidden lg:block text-left">
                <p className="text-sm font-semibold text-[#151c27] leading-tight font-['Poppins']">
                  Vikram Singh
                </p>
                <p className="text-[11px] text-gray-500 font-medium">Director</p>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex overflow-x-auto bg-white border-b border-gray-200 p-2 gap-2 text-xs font-semibold shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
              activeTab === 'overview' ? 'bg-[#3525cd] text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
              activeTab === 'students' ? 'bg-[#3525cd] text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            Students
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
              activeTab === 'courses' ? 'bg-[#3525cd] text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            Courses
          </button>
          <button
            onClick={() => setActiveTab('finance')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
              activeTab === 'finance' ? 'bg-[#3525cd] text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            Finance
          </button>
          <button
            onClick={() => setActiveTab('churn')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
              activeTab === 'churn' ? 'bg-[#3525cd] text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            AI Churn
          </button>
        </div>

        {/* Page Content Area */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full flex flex-col gap-8 pb-16">
          {/* OVERVIEW TAB (Coaching Owner Dashboard) */}
          {activeTab === 'overview' && (
            <>
              {/* Header Section */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                    Performance Overview
                  </h2>
                  <p className="text-sm text-gray-500 mt-1 font-['Inter']">
                    Welcome back. Here's what's happening with CoachFlow today.
                  </p>
                </div>
                <div className="flex items-center gap-3 font-medium text-sm">
                  <button
                    onClick={handleExportData}
                    className="px-4 py-2.5 bg-white border border-[#dce2f3] rounded-xl text-[#151c27] flex items-center gap-2 hover:bg-[#f0f3ff] transition-colors shadow-2xs cursor-pointer font-semibold"
                  >
                    <Download className="w-4 h-4 text-gray-600" />
                    <span>Export Data</span>
                  </button>
                  <button
                    onClick={() => setShowAdmissionModal(true)}
                    className="px-4 py-2.5 bg-[#4f46e5] text-white rounded-xl flex items-center gap-2 hover:bg-[#3525cd] transition-colors shadow-md shadow-[#4f46e5]/20 cursor-pointer font-semibold"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Admission</span>
                  </button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Stat 1 */}
                <div className="bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#e2e8f8] flex items-center justify-center text-[#3525cd]">
                      <Users className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                      +12%
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
                      Total Students
                    </p>
                    <p className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                      {students.length > 5 ? students.length * 200 : '1,248'}
                    </p>
                  </div>
                </div>

                {/* Stat 2 */}
                <div className="bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                      <IndianRupee className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                      +8.4%
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
                      Monthly Revenue
                    </p>
                    <p className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                      ₹ 8,42,000
                    </p>
                  </div>
                </div>

                {/* Stat 3 */}
                <div className="bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800">
                      <Clock className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 bg-red-100 text-red-800 rounded-full text-xs font-bold">
                      -2.1%
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
                      Pending Fees
                    </p>
                    <p className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                      ₹ 1,15,400
                    </p>
                  </div>
                </div>

                {/* Stat 4 */}
                <div className="bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700">
                      <UserPlus className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                      New
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
                      New Admissions (Month)
                    </p>
                    <p className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                      42
                    </p>
                  </div>
                </div>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Bar Chart Component */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="font-['Poppins'] text-xl font-bold text-[#151c27]">
                        Student Enrollment Growth
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        New student signups over the last 6 months
                      </p>
                    </div>
                    <select className="border border-[#dce2f3] rounded-xl text-xs font-semibold px-3 py-1.5 bg-white outline-none focus:border-[#3525cd]">
                      <option>Last 6 Months</option>
                      <option>This Year</option>
                    </select>
                  </div>

                  {/* Simulated Interactive Bar Chart */}
                  <div className="flex-1 flex items-end gap-3 sm:gap-6 h-64 mt-auto pt-6 border-b border-gray-100">
                    <div className="flex-1 flex flex-col justify-end group cursor-pointer">
                      <div className="w-full bg-[#c3c0ff] rounded-t-lg h-[40%] group-hover:bg-[#3525cd] transition-all relative">
                        <span className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded-md font-bold whitespace-nowrap transition-opacity">
                          Jan: 120
                        </span>
                      </div>
                      <span className="text-center mt-2 text-xs font-semibold text-gray-500">Jan</span>
                    </div>

                    <div className="flex-1 flex flex-col justify-end group cursor-pointer">
                      <div className="w-full bg-[#a9a5ff] rounded-t-lg h-[55%] group-hover:bg-[#3525cd] transition-all relative">
                        <span className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded-md font-bold whitespace-nowrap transition-opacity">
                          Feb: 155
                        </span>
                      </div>
                      <span className="text-center mt-2 text-xs font-semibold text-gray-500">Feb</span>
                    </div>

                    <div className="flex-1 flex flex-col justify-end group cursor-pointer">
                      <div className="w-full bg-[#8f8aff] rounded-t-lg h-[70%] group-hover:bg-[#3525cd] transition-all relative">
                        <span className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded-md font-bold whitespace-nowrap transition-opacity">
                          Mar: 180
                        </span>
                      </div>
                      <span className="text-center mt-2 text-xs font-semibold text-gray-500">Mar</span>
                    </div>

                    <div className="flex-1 flex flex-col justify-end group cursor-pointer">
                      <div className="w-full bg-[#756fff] rounded-t-lg h-[65%] group-hover:bg-[#3525cd] transition-all relative">
                        <span className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded-md font-bold whitespace-nowrap transition-opacity">
                          Apr: 165
                        </span>
                      </div>
                      <span className="text-center mt-2 text-xs font-semibold text-gray-500">Apr</span>
                    </div>

                    <div className="flex-1 flex flex-col justify-end group cursor-pointer">
                      <div className="w-full bg-[#5c54ff] rounded-t-lg h-[85%] group-hover:bg-[#3525cd] transition-all relative">
                        <span className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded-md font-bold whitespace-nowrap transition-opacity">
                          May: 210
                        </span>
                      </div>
                      <span className="text-center mt-2 text-xs font-semibold text-gray-500">May</span>
                    </div>

                    <div className="flex-1 flex flex-col justify-end group cursor-pointer">
                      <div className="w-full bg-[#3525cd] rounded-t-lg h-[100%] group-hover:opacity-90 transition-all relative">
                        <span className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded-md font-bold whitespace-nowrap transition-opacity">
                          Jun: 248 (Peak)
                        </span>
                      </div>
                      <span className="text-center mt-2 text-xs font-bold text-[#3525cd]">Jun</span>
                    </div>
                  </div>
                </div>

                {/* Donut Chart Component */}
                <div className="bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col justify-between">
                  <div>
                    <h3 className="font-['Poppins'] text-xl font-bold text-[#151c27]">Fee Status</h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Collection progress for current month
                    </p>
                  </div>

                  <div className="relative w-44 h-44 mx-auto my-6">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="#e2dfff"
                        strokeWidth="12"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="#3525cd"
                        strokeWidth="12"
                        strokeDasharray="251.2"
                        strokeDashoffset="62.8"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-['Poppins'] text-3xl font-extrabold text-[#151c27]">
                        75%
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 tracking-wider">
                        COLLECTED
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-sm">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#3525cd]"></div>
                        <span className="text-gray-600 font-medium">Collected</span>
                      </div>
                      <span className="font-bold text-[#151c27]">₹ 6.3L</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#e2dfff]"></div>
                        <span className="text-gray-600 font-medium">Remaining</span>
                      </div>
                      <span className="font-bold text-[#151c27]">₹ 2.1L</span>
                    </div>
                    <button
                      onClick={() => showToast('Fee reminder SMS & WhatsApp alerts dispatched!')}
                      className="mt-3 w-full py-2.5 border border-[#dce2f3] rounded-xl text-[#3525cd] font-semibold hover:bg-[#f0f3ff] transition-colors cursor-pointer text-xs"
                    >
                      Send Reminders
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Actions Grid */}
              <div>
                <h3 className="font-['Poppins'] text-xl font-bold text-[#151c27] mb-4">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <button
                    onClick={() => setShowAdmissionModal(true)}
                    className="bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col items-center justify-center gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#e2dfff] flex items-center justify-center text-[#3525cd] group-hover:bg-[#3525cd] group-hover:text-white transition-colors">
                      <UserPlus className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-sm text-[#151c27] font-['Poppins']">
                      Add Student
                    </span>
                  </button>

                  <button
                    onClick={() => setShowCourseModal(true)}
                    className="bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col items-center justify-center gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#e2dfff] flex items-center justify-center text-[#3525cd] group-hover:bg-[#3525cd] group-hover:text-white transition-colors">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-sm text-[#151c27] font-['Poppins']">
                      Create Course
                    </span>
                  </button>

                  <button
                    onClick={() => setShowNoticeModal(true)}
                    className="bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col items-center justify-center gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#e2dfff] flex items-center justify-center text-[#3525cd] group-hover:bg-[#3525cd] group-hover:text-white transition-colors">
                      <Send className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-sm text-[#151c27] font-['Poppins']">
                      Send Notice
                    </span>
                  </button>

                  <button
                    onClick={handleExportData}
                    className="bg-white rounded-2xl p-6 shadow-2xs border border-[#dce2f3] flex flex-col items-center justify-center gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#e2dfff] flex items-center justify-center text-[#3525cd] group-hover:bg-[#3525cd] group-hover:text-white transition-colors">
                      <BarChart2 className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-sm text-[#151c27] font-['Poppins']">
                      View Reports
                    </span>
                  </button>
                </div>
              </div>

              {/* Recent Admissions Table */}
              <div className="bg-white rounded-2xl shadow-2xs border border-[#dce2f3] overflow-hidden">
                <div className="p-6 border-b border-[#dce2f3] flex justify-between items-center">
                  <h3 className="font-['Poppins'] text-xl font-bold text-[#151c27]">
                    Recent Admissions
                  </h3>
                  <button
                    onClick={() => setActiveTab('students')}
                    className="text-xs font-semibold text-[#3525cd] hover:underline cursor-pointer"
                  >
                    View All Students
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#f0f3ff] border-b border-[#dce2f3] text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        <th className="p-4">Student Name</th>
                        <th className="p-4">Course</th>
                        <th className="p-4">Batch</th>
                        <th className="p-4">Fee Status</th>
                        <th className="p-4">Date</th>
                        <th className="p-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-[#151c27]">
                      <tr className="border-b border-gray-100 hover:bg-[#f0f3ff]/50 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#eaddff] text-[#25005a] flex items-center justify-center font-bold text-xs">
                            AS
                          </div>
                          <span className="font-semibold">Arjun Sharma</span>
                        </td>
                        <td className="p-4 text-gray-700">Advanced Java</td>
                        <td className="p-4 text-gray-500">Morning B1</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-md text-[10px] font-extrabold uppercase">
                            Paid
                          </span>
                        </td>
                        <td className="p-4 text-gray-500 text-xs">Oct 12, 2023</td>
                        <td className="p-4 text-center">
                          <button className="text-gray-400 hover:text-[#3525cd] p-1">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-100 hover:bg-[#f0f3ff]/50 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-red-100 text-red-800 flex items-center justify-center font-bold text-xs">
                            RK
                          </div>
                          <span className="font-semibold">Riya Kapoor</span>
                        </td>
                        <td className="p-4 text-gray-700">UI/UX Masterclass</td>
                        <td className="p-4 text-gray-500">Weekend W2</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-md text-[10px] font-extrabold uppercase">
                            Pending
                          </span>
                        </td>
                        <td className="p-4 text-gray-500 text-xs">Oct 11, 2023</td>
                        <td className="p-4 text-center">
                          <button className="text-gray-400 hover:text-[#3525cd] p-1">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-100 hover:bg-[#f0f3ff]/50 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                            MV
                          </div>
                          <span className="font-semibold">Manoj Verma</span>
                        </td>
                        <td className="p-4 text-gray-700">Full Stack Web</td>
                        <td className="p-4 text-gray-500">Evening E1</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-md text-[10px] font-extrabold uppercase">
                            Paid
                          </span>
                        </td>
                        <td className="p-4 text-gray-500 text-xs">Oct 10, 2023</td>
                        <td className="p-4 text-center">
                          <button className="text-gray-400 hover:text-[#3525cd] p-1">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>

                      {/* Render newly added students dynamically */}
                      {students.slice(0, 2).map((st) => (
                        <tr key={st.id} className="hover:bg-[#f0f3ff]/50 transition-colors">
                          <td className="p-4 flex items-center gap-3">
                            <img src={st.avatar} alt={st.name} className="w-8 h-8 rounded-full object-cover" />
                            <span className="font-semibold">{st.name}</span>
                          </td>
                          <td className="p-4 text-gray-700">{st.program}</td>
                          <td className="p-4 text-gray-500">Regular B2</td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-md text-[10px] font-extrabold uppercase">
                              Paid
                            </span>
                          </td>
                          <td className="p-4 text-gray-500 text-xs">Today</td>
                          <td className="p-4 text-center">
                            <button className="text-gray-400 hover:text-[#3525cd] p-1">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* STUDENTS TAB (Coaching Owner Student Directory & Profile Detail) */}
          {activeTab === 'students' && (
            <div className="space-y-6 font-['Inter']">
              {selectedStudentForProfile ? (
                /* STUDENT PROFILE DETAILED VIEW */
                <div className="space-y-6 pb-12">
                  {/* Back Navigation */}
                  <button
                    onClick={() => setSelectedStudentForProfile(null)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#3525cd] hover:text-[#4f46e5] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Student Directory</span>
                  </button>

                  {/* Profile Header Card */}
                  <div className="bg-white rounded-xl shadow-xs p-6 mb-8 border border-[#dce2f3] flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#f9f9ff] shrink-0 shadow-sm bg-[#e2dfff] flex items-center justify-center font-bold text-2xl text-[#0f0069]">
                      {selectedStudentForProfile.avatar ? (
                        <img
                          src={selectedStudentForProfile.avatar}
                          alt={selectedStudentForProfile.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        selectedStudentForProfile.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                        <h2 className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                          {selectedStudentForProfile.name}
                        </h2>
                        <span className="px-2.5 py-1 bg-[#3525cd]/10 text-[#3525cd] rounded text-xs font-semibold self-start md:self-center">
                          ID: STU-2023-0492
                        </span>
                        <span className="px-2.5 py-1 bg-[#006693]/20 text-[#006693] rounded text-xs font-semibold self-start md:self-center ml-0 md:ml-2">
                          Active
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#464555]">
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-4 h-4 text-gray-400" />
                          {selectedStudentForProfile.name.toLowerCase().replace(/\s+/g, '.')}@example.com
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-4 h-4 text-gray-400" />
                          +1 (555) 123-4567
                        </div>
                        <div className="flex items-center gap-1.5">
                          <School className="w-4 h-4 text-gray-400" />
                          Grade 11 - Science Stream
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
                      <button
                        onClick={() => showToast(`Message thread opened for ${selectedStudentForProfile.name}`)}
                        className="flex-1 md:flex-none px-4 py-2 bg-white text-[#151c27] border border-[#c7c4d8] rounded-lg text-sm font-medium hover:bg-[#f0f3ff] transition-colors shadow-xs cursor-pointer"
                      >
                        Message
                      </button>
                      <button
                        onClick={() => showToast(`Edit profile form opened for ${selectedStudentForProfile.name}`)}
                        className="flex-1 md:flex-none px-4 py-2 bg-[#3525cd] text-white rounded-lg text-sm font-medium hover:bg-[#4f46e5] transition-colors shadow-xs cursor-pointer"
                      >
                        Edit Profile
                      </button>
                    </div>
                  </div>

                  {/* Navigation Tabs */}
                  <div className="border-b border-[#dce2f3] mb-6 overflow-x-auto">
                    <nav className="flex gap-6 min-w-max px-2">
                      {[
                        { id: 'overview', label: 'Overview' },
                        { id: 'fees', label: 'Fees' },
                        { id: 'attendance', label: 'Attendance' },
                        { id: 'performance', label: 'Performance' },
                        { id: 'documents', label: 'Documents' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setProfileTab(tab.id as any)}
                          className={`pb-3 font-medium text-sm transition-colors border-b-2 cursor-pointer ${
                            profileTab === tab.id
                              ? 'border-[#3525cd] text-[#3525cd]'
                              : 'border-transparent text-[#464555] hover:text-[#151c27]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </nav>
                  </div>

                  {/* Tab Content */}
                  {profileTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Left Column: Enrollment & Progress */}
                      <div className="md:col-span-2 flex flex-col gap-6">
                        {/* Course Progress */}
                        <div className="bg-white rounded-xl shadow-xs p-6 border border-[#dce2f3]">
                          <h3 className="font-['Poppins'] text-xl font-semibold text-[#151c27] mb-4">
                            Current Courses
                          </h3>
                          <div className="space-y-4">
                            <div className="p-4 border border-[#dce2f3] rounded-lg hover:bg-[#f0f3ff] transition-colors">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h4 className="font-medium text-[#151c27] text-sm">
                                    Advanced Physics (AP-101)
                                  </h4>
                                  <p className="text-xs text-[#464555] mt-0.5">Prof. Sarah Jenkins</p>
                                </div>
                                <span className="font-semibold text-sm text-[#3525cd]">78%</span>
                              </div>
                              <div className="w-full bg-[#dce2f3] rounded-full h-2">
                                <div className="bg-[#3525cd] h-2 rounded-full" style={{ width: '78%' }}></div>
                              </div>
                            </div>

                            <div className="p-4 border border-[#dce2f3] rounded-lg hover:bg-[#f0f3ff] transition-colors">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h4 className="font-medium text-[#151c27] text-sm">
                                    Calculus II (MATH-202)
                                  </h4>
                                  <p className="text-xs text-[#464555] mt-0.5">Dr. Robert Chen</p>
                                </div>
                                <span className="font-semibold text-sm text-[#3525cd]">65%</span>
                              </div>
                              <div className="w-full bg-[#dce2f3] rounded-full h-2">
                                <div className="bg-[#3525cd] h-2 rounded-full" style={{ width: '65%' }}></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Recent Test Scores */}
                        <div className="bg-white rounded-xl shadow-xs p-6 border border-[#dce2f3]">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="font-['Poppins'] text-xl font-semibold text-[#151c27]">
                              Recent Assessments
                            </h3>
                            <button
                              onClick={() => showToast('Viewing all test assessments...')}
                              className="text-[#3525cd] text-xs font-medium hover:underline cursor-pointer"
                            >
                              View All
                            </button>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="border-b border-[#dce2f3] text-xs font-medium text-[#464555]">
                                  <th className="py-3 px-4">Test Name</th>
                                  <th className="py-3 px-4">Subject</th>
                                  <th className="py-3 px-4">Date</th>
                                  <th className="py-3 px-4 text-right">Score</th>
                                </tr>
                              </thead>
                              <tbody className="text-sm">
                                <tr className="border-b border-[#dce2f3]/50 hover:bg-gray-50 transition-colors">
                                  <td className="py-3 px-4 font-medium text-[#151c27]">Midterm Exam</td>
                                  <td className="py-3 px-4 text-[#464555]">Physics</td>
                                  <td className="py-3 px-4 text-[#464555]">Oct 15, 2023</td>
                                  <td className="py-3 px-4 text-right font-semibold text-[#151c27]">88/100 text-on-surface</td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                  <td className="py-3 px-4 font-medium text-[#151c27]">Quiz 4</td>
                                  <td className="py-3 px-4 text-[#464555]">Calculus</td>
                                  <td className="py-3 px-4 text-[#464555]">Oct 10, 2023</td>
                                  <td className="py-3 px-4 text-right font-semibold text-[#151c27]">92/100</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Financials & Quick Stats */}
                      <div className="flex flex-col gap-6">
                        {/* Financial Summary Card */}
                        <div className="bg-gradient-to-br from-[#e2dfff] to-[#4f46e5]/10 rounded-xl shadow-xs p-6 border border-[#e2dfff]/50 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-[#3525cd]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
                          <div className="flex items-center gap-2 mb-4 text-[#0f0069]">
                            <Wallet className="w-5 h-5" />
                            <h3 className="font-['Poppins'] text-xl font-semibold">Fee Summary</h3>
                          </div>
                          <div className="mb-4">
                            <p className="text-xs text-[#0f0069]/80 uppercase tracking-wider mb-1 font-medium">Total Outstanding</p>
                            <p className="font-['Poppins'] text-4xl font-bold text-[#3323cc]">
                              ₹12,500<span className="text-lg text-[#0f0069]/60 font-normal">.00</span>
                            </p>
                          </div>
                          <div className="space-y-2 mb-6 text-sm">
                            <div className="flex justify-between">
                              <span className="text-[#0f0069]/80">Total Billed</span>
                              <span className="font-medium text-[#3323cc]">₹45,000.00</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#0f0069]/80">Paid</span>
                              <span className="font-medium text-[#006693]">₹32,500.00</span>
                            </div>
                          </div>
                          <button
                            onClick={() => showToast(`Payment collection initiated for ${selectedStudentForProfile.name}`)}
                            className="w-full py-2 bg-[#3525cd] text-white rounded-lg font-medium text-sm hover:bg-[#4f46e5] transition-colors shadow-xs flex justify-center items-center gap-2 cursor-pointer"
                          >
                            <span>Collect Payment</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Quick Attendance */}
                        <div className="bg-white rounded-xl shadow-xs p-6 border border-[#dce2f3]">
                          <h3 className="font-['Poppins'] text-xl font-semibold text-[#151c27] mb-4">
                            Attendance Rate
                          </h3>
                          <div className="flex items-center justify-center mb-4">
                            <div
                              className="relative w-32 h-32 rounded-full flex items-center justify-center"
                              style={{
                                background: `conic-gradient(#3525cd ${selectedStudentForProfile.attendanceRate}%, #dce2f3 0)`,
                              }}
                            >
                              <div className="w-24 h-24 bg-white rounded-full flex flex-col items-center justify-center">
                                <span className="font-['Poppins'] text-3xl font-bold text-[#3525cd]">
                                  {selectedStudentForProfile.attendanceRate}%
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-between text-sm text-center">
                            <div>
                              <p className="text-[#464555] text-xs">Classes</p>
                              <p className="font-medium text-[#151c27]">45 Total</p>
                            </div>
                            <div>
                              <p className="text-[#464555] text-xs">Present</p>
                              <p className="font-medium text-[#006693]">41</p>
                            </div>
                            <div>
                              <p className="text-[#464555] text-xs">Absent</p>
                              <p className="font-medium text-[#ba1a1a]">4</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {profileTab === 'fees' && (
                    <div className="bg-white rounded-2xl shadow-2xs p-6 border border-[#dce2f3] space-y-4">
                      <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                        <h3 className="font-['Poppins'] text-lg font-bold text-[#151c27]">
                          Fee Breakdown & Payment Receipts
                        </h3>
                        <button
                          onClick={() => showToast('Generating GST fee invoice PDF...')}
                          className="px-4 py-2 bg-[#3525cd] text-white rounded-xl text-xs font-semibold cursor-pointer"
                        >
                          Download Fee Statement
                        </button>
                      </div>
                      <div className="space-y-3 text-xs">
                        <div className="p-4 bg-[#f9f9ff] rounded-xl border border-[#dce2f3] flex justify-between items-center">
                          <div>
                            <p className="font-bold text-gray-900">Installment 1 - Tuition Fee</p>
                            <p className="text-gray-500">Paid on 15 May 2026 via UPI (Ref: TXN987214)</p>
                          </div>
                          <span className="font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                            ₹20,000 Paid
                          </span>
                        </div>
                        <div className="p-4 bg-[#f9f9ff] rounded-xl border border-[#dce2f3] flex justify-between items-center">
                          <div>
                            <p className="font-bold text-gray-900">Installment 2 - Study Material & Test Series</p>
                            <p className="text-gray-500">Paid on 10 Jul 2026 via Bank Transfer</p>
                          </div>
                          <span className="font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                            ₹12,500 Paid
                          </span>
                        </div>
                        <div className="p-4 bg-[#fff0f0] rounded-xl border border-red-200 flex justify-between items-center">
                          <div>
                            <p className="font-bold text-red-900">Installment 3 - Final Term Exam Fee</p>
                            <p className="text-red-600 font-medium">Due Date: 15 Aug 2026</p>
                          </div>
                          <span className="font-bold text-red-700 bg-red-100 px-3 py-1 rounded-full">
                            ₹12,500 Outstanding
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {profileTab === 'attendance' && (
                    <div className="bg-white rounded-2xl shadow-2xs p-6 border border-[#dce2f3] space-y-4">
                      <h3 className="font-['Poppins'] text-lg font-bold text-[#151c27]">
                        Recent QR & Biometric Check-in Log
                      </h3>
                      <div className="divide-y divide-gray-100 text-xs">
                        {[
                          { date: 'Today, 8:58 AM', batch: 'Morning M1 - Physics', method: 'QR Scan', status: 'On-Time' },
                          { date: 'Yesterday, 9:02 AM', batch: 'Morning M1 - Chemistry', method: 'Facial ID', status: 'On-Time' },
                          { date: '05 Aug, 9:15 AM', batch: 'Morning M1 - Maths', method: 'Manual', status: 'Late (15m)' },
                          { date: '04 Aug, 9:00 AM', batch: 'Morning M1 - Physics', method: 'QR Scan', status: 'On-Time' },
                        ].map((log, i) => (
                          <div key={i} className="py-3 flex justify-between items-center">
                            <div>
                              <p className="font-bold text-gray-900">{log.date}</p>
                              <p className="text-gray-500">{log.batch} • {log.method}</p>
                            </div>
                            <span className="font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                              {log.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {profileTab === 'performance' && (
                    <div className="bg-white rounded-2xl shadow-2xs p-6 border border-[#dce2f3] space-y-4">
                      <h3 className="font-['Poppins'] text-lg font-bold text-[#151c27]">
                        Subject Performance Breakdown & All-India Rank
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-4 bg-[#f0f3ff] rounded-xl text-center">
                          <p className="text-xs text-gray-500 font-medium">Batch Rank</p>
                          <p className="text-2xl font-extrabold text-[#3525cd] font-['Poppins'] mt-1">#4 / 120</p>
                        </div>
                        <div className="p-4 bg-[#f0f3ff] rounded-xl text-center">
                          <p className="text-xs text-gray-500 font-medium">Percentile</p>
                          <p className="text-2xl font-extrabold text-emerald-600 font-['Poppins'] mt-1">98.4%ile</p>
                        </div>
                        <div className="p-4 bg-[#f0f3ff] rounded-xl text-center">
                          <p className="text-xs text-gray-500 font-medium">Strong Subject</p>
                          <p className="text-2xl font-extrabold text-[#3525cd] font-['Poppins'] mt-1">Physics</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {profileTab === 'documents' && (
                    <div className="bg-white rounded-2xl shadow-2xs p-6 border border-[#dce2f3] space-y-4">
                      <h3 className="font-['Poppins'] text-lg font-bold text-[#151c27]">
                        Student Verification & Academic Documents
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-4 text-xs">
                        {[
                          { title: 'Admission Enrollment Form PDF', date: 'Uploaded May 2026' },
                          { title: 'Aadhaar Identity Verification', date: 'Verified' },
                          { title: 'Grade 10 Board Marksheet', date: 'Uploaded May 2026' },
                          { title: 'Signed Coaching Terms & Declaration', date: 'Verified' },
                        ].map((doc, i) => (
                          <div key={i} className="p-3 border border-[#dce2f3] rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <FileText className="w-4 h-4 text-[#3525cd]" />
                              <div>
                                <p className="font-semibold text-gray-900">{doc.title}</p>
                                <p className="text-gray-400 text-[10px]">{doc.date}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => showToast(`Opening ${doc.title}...`)}
                              className="text-[#3525cd] font-bold hover:underline cursor-pointer"
                            >
                              View
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* STUDENT DIRECTORY LISTING */
                <>
                  {/* Header & Main Action */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="font-['Poppins'] text-3xl font-bold text-[#151c27]">
                        Student Directory
                      </h2>
                      <p className="text-sm text-gray-500 mt-1">
                        Manage your active enrollments and fee statuses.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowAdmissionModal(true)}
                      className="px-5 py-2.5 bg-[#4f46e5] hover:bg-[#3525cd] text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-[#4f46e5]/20 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Student</span>
                    </button>
                  </div>

                  {/* Filters & Table Card */}
                  <div className="bg-white rounded-2xl shadow-2xs border border-[#dce2f3] overflow-hidden">
                    {/* Filter Toolbar */}
                    <div className="p-4 sm:p-6 border-b border-[#dce2f3] bg-[#f9f9ff] flex flex-col md:flex-row gap-4 items-center justify-between">
                      {/* Search Input */}
                      <div className="relative w-full md:w-80">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                          <Search className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          value={studentDirectorySearch}
                          onChange={(e) => {
                            setStudentDirectorySearch(e.target.value);
                            setStudentListPage(1);
                          }}
                          placeholder="Search by name or ID..."
                          className="block w-full pl-10 pr-4 py-2 border border-[#dce2f3] rounded-xl bg-white text-sm text-[#151c27] placeholder-gray-400 focus:outline-none focus:border-[#3525cd] transition-all"
                        />
                      </div>

                      {/* Filter Dropdowns */}
                      <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
                        <select
                          value={selectedCourseFilter}
                          onChange={(e) => {
                            setSelectedCourseFilter(e.target.value);
                            setStudentListPage(1);
                          }}
                          className="px-3 py-2 text-xs font-semibold border border-[#dce2f3] rounded-xl bg-white text-gray-700 outline-none focus:border-[#3525cd] cursor-pointer"
                        >
                          <option>All Courses</option>
                          <option>JEE Advanced Masterclass</option>
                          <option>NEET Crash Course</option>
                          <option>CAT & IPMAT Masterclass</option>
                          <option>UPSC Civil Services Foundation</option>
                          <option>Foundation X</option>
                        </select>

                        <select
                          value={selectedBatchFilter}
                          onChange={(e) => {
                            setSelectedBatchFilter(e.target.value);
                            setStudentListPage(1);
                          }}
                          className="px-3 py-2 text-xs font-semibold border border-[#dce2f3] rounded-xl bg-white text-gray-700 outline-none focus:border-[#3525cd] cursor-pointer"
                        >
                          <option>All Batches</option>
                          <option>Morning (M1)</option>
                          <option>Evening (E1)</option>
                          <option>Weekend (W1)</option>
                        </select>

                        <select
                          value={selectedFeeFilter}
                          onChange={(e) => {
                            setSelectedFeeFilter(e.target.value);
                            setStudentListPage(1);
                          }}
                          className="px-3 py-2 text-xs font-semibold border border-[#dce2f3] rounded-xl bg-white text-gray-700 outline-none focus:border-[#3525cd] cursor-pointer"
                        >
                          <option>Fee Status</option>
                          <option>Paid</option>
                          <option>Pending</option>
                          <option>Overdue</option>
                        </select>
                      </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#f0f3ff] border-b border-[#dce2f3] text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                            <th className="p-4 sm:px-6">Student</th>
                            <th className="p-4 sm:px-6">Course & Batch</th>
                            <th className="p-4 sm:px-6">Fee Status</th>
                            <th className="p-4 sm:px-6 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm text-[#151c27]">
                          {(() => {
                            const getStudentMetadata = (st: Student, idx: number) => {
                              const batches = ['Morning (M1)', 'Evening (E1)', 'Weekend (W1)'];
                              const batch = batches[idx % batches.length];
                              
                              let status: 'Paid' | 'Pending' | 'Overdue' = 'Paid';
                              if (st.riskLevel === 'High' || st.churnRiskScore > 60) {
                                status = 'Overdue';
                              } else if (st.riskLevel === 'Medium' || idx % 3 === 1) {
                                status = 'Pending';
                              }

                              return { batch, status };
                            };

                            const filteredStudents = students.filter((st, idx) => {
                              const { batch, status } = getStudentMetadata(st, idx);
                              const matchesSearch =
                                st.name.toLowerCase().includes(studentDirectorySearch.toLowerCase()) ||
                                `STU-2026-00${st.id}`.toLowerCase().includes(studentDirectorySearch.toLowerCase());

                              const matchesCourse =
                                selectedCourseFilter === 'All Courses' ||
                                st.program.toLowerCase().includes(selectedCourseFilter.toLowerCase());

                              const matchesBatch =
                                selectedBatchFilter === 'All Batches' ||
                                batch.toLowerCase().includes(selectedBatchFilter.toLowerCase());

                              const matchesFee =
                                selectedFeeFilter === 'Fee Status' ||
                                status.toLowerCase() === selectedFeeFilter.toLowerCase();

                              return matchesSearch && matchesCourse && matchesBatch && matchesFee;
                            });

                            if (filteredStudents.length === 0) {
                              return (
                                <tr>
                                  <td colSpan={4} className="p-8 text-center text-gray-500 text-sm">
                                    No students found matching your criteria.
                                  </td>
                                </tr>
                              );
                            }

                            return filteredStudents.map((st, idx) => {
                              const { batch, status } = getStudentMetadata(st, idx);
                              const studentCode = `STU-2026-00${st.id || idx + 1}`;
                              const initials = st.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                                .toUpperCase();

                              return (
                                <tr key={st.id} className="hover:bg-[#f0f3ff]/50 transition-colors">
                                  <td className="p-4 sm:px-6">
                                    <div className="flex items-center gap-3">
                                      {st.avatar ? (
                                        <img
                                          src={st.avatar}
                                          alt={st.name}
                                          className="w-10 h-10 rounded-full object-cover border border-[#dce2f3]"
                                        />
                                      ) : (
                                        <div className="w-10 h-10 rounded-full bg-[#e2dfff] text-[#0f0069] flex items-center justify-center font-bold text-xs">
                                          {initials}
                                        </div>
                                      )}
                                      <div>
                                        <div className="font-semibold text-gray-900">{st.name}</div>
                                        <div className="text-xs text-gray-400">ID: {studentCode}</div>
                                      </div>
                                    </div>
                                  </td>

                                  <td className="p-4 sm:px-6">
                                    <div className="font-medium text-gray-800">{st.program}</div>
                                    <div className="text-xs text-gray-500 mt-0.5">{batch}</div>
                                  </td>

                                  <td className="p-4 sm:px-6">
                                    {status === 'Paid' && (
                                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-[#c9e6ff] text-[#001e2f]">
                                        Paid
                                      </span>
                                    )}
                                    {status === 'Pending' && (
                                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-[#eaddff] text-[#25005a]">
                                        Pending
                                      </span>
                                    )}
                                    {status === 'Overdue' && (
                                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800">
                                        Overdue
                                      </span>
                                    )}
                                  </td>

                                  <td className="p-4 sm:px-6 text-right">
                                    <div className="flex items-center justify-end gap-3 text-xs font-semibold">
                                      <button
                                        onClick={() => {
                                          setSelectedStudentForProfile(st);
                                          setProfileTab('overview');
                                        }}
                                        className="text-[#3525cd] hover:text-[#4f46e5] cursor-pointer"
                                      >
                                        View Profile
                                      </button>
                                      <button
                                        onClick={() => showToast(`Edit student details for ${st.name}`)}
                                        className="text-gray-500 hover:text-gray-800 cursor-pointer"
                                      >
                                        Edit
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            });
                          })()}
                        </tbody>
                      </table>
                    </div>

                    {/* Pagination */}
                    <div className="bg-[#f9f9ff] px-6 py-4 border-t border-[#dce2f3] flex items-center justify-between">
                      <p className="text-xs text-gray-500">
                        Showing <span className="font-bold text-gray-900">1</span> to{' '}
                        <span className="font-bold text-gray-900">{students.length}</span> of{' '}
                        <span className="font-bold text-gray-900">{students.length}</span> results
                      </p>
                      <div className="flex items-center gap-1 text-xs font-medium">
                        <button
                          disabled={studentListPage === 1}
                          onClick={() => setStudentListPage((p) => Math.max(1, p - 1))}
                          className="px-2.5 py-1.5 border border-[#dce2f3] rounded-lg bg-white text-gray-600 hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
                        >
                          Prev
                        </button>
                        <button className="px-3 py-1.5 rounded-lg bg-[#3525cd] text-white font-bold cursor-pointer">
                          1
                        </button>
                        <button
                          onClick={() => showToast('Pagination page 2 loaded')}
                          className="px-3 py-1.5 border border-[#dce2f3] rounded-lg bg-white text-gray-600 hover:bg-gray-100 cursor-pointer"
                        >
                          2
                        </button>
                        <button
                          onClick={() => setStudentListPage((p) => p + 1)}
                          className="px-2.5 py-1.5 border border-[#dce2f3] rounded-lg bg-white text-gray-600 hover:bg-gray-100 cursor-pointer"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* COURSES TAB */}
          {activeTab === 'courses' && (
            <div className="space-y-6">
              {/* Page Header & Filters */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
                <div>
                  <h2 className="font-['Poppins'] text-3xl md:text-4xl font-bold text-[#151c27] mb-1">
                    Course Library
                  </h2>
                  <p className="font-['Inter'] text-base md:text-lg text-[#464555]">
                    Manage your curriculum, modules, and track student enrollment across all programs.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                  {/* Mobile Search */}
                  <div className="w-full md:hidden relative mb-2">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#777587]" />
                    <input
                      type="text"
                      value={courseSearchQuery}
                      onChange={(e) => setCourseSearchQuery(e.target.value)}
                      placeholder="Search courses..."
                      className="w-full pl-10 pr-4 py-2 bg-white border border-[#c7c4d8] rounded-lg text-sm font-['Inter'] focus:border-[#3525cd] focus:ring-2 focus:ring-[#c3c0ff] transition-all outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 px-3 py-2 bg-white border border-[#c7c4d8] rounded-lg cursor-pointer hover:border-[#3525cd] transition-colors">
                    <Filter className="w-4 h-4 text-[#777587]" />
                    <select
                      value={courseCategoryFilter}
                      onChange={(e) => setCourseCategoryFilter(e.target.value)}
                      className="bg-transparent border-none p-0 text-sm font-medium text-[#151c27] focus:ring-0 cursor-pointer outline-none w-32 font-['Inter']"
                    >
                      <option>All Categories</option>
                      <option>Leadership</option>
                      <option>Technical</option>
                      <option>Soft Skills</option>
                      <option>Draft</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-2 bg-white border border-[#c7c4d8] rounded-lg cursor-pointer hover:border-[#3525cd] transition-colors">
                    <ArrowUpDown className="w-4 h-4 text-[#777587]" />
                    <select
                      value={courseSortOption}
                      onChange={(e) => setCourseSortOption(e.target.value)}
                      className="bg-transparent border-none p-0 text-sm font-medium text-[#151c27] focus:ring-0 cursor-pointer outline-none w-32 font-['Inter']"
                    >
                      <option>Most Popular</option>
                      <option>Newest</option>
                      <option>A-Z</option>
                    </select>
                  </div>

                  <button
                    onClick={() => setShowCourseModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#3525cd] text-white rounded-lg font-medium text-sm hover:bg-[#4f46e5] transition-colors shadow-xs ml-auto md:ml-0 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Create Course</span>
                  </button>
                </div>
              </div>

              {/* Bento Grid of Courses */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedCourses.map((course) => {
                  if (course.isDraft) {
                    return (
                      <article
                        key={course.id}
                        className="bg-white rounded-xl shadow-xs border border-dashed border-[#c7c4d8] overflow-hidden group hover:shadow-md transition-all hover:-translate-y-1 opacity-90 flex flex-col justify-between"
                      >
                        <div className="h-48 w-full relative flex items-center justify-center bg-[#f0f3ff]">
                          <ImageIcon className="w-10 h-10 text-[#c7c4d8]" />
                          <div className="absolute top-3 left-3 bg-[#dce2f3] text-[#464555] font-semibold text-xs px-2.5 py-1 rounded-md backdrop-blur-xs bg-opacity-90">
                            Draft
                          </div>
                        </div>
                        <div className="p-6 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-['Poppins'] text-xl font-semibold text-[#151c27] mb-2">
                              {course.title}
                            </h3>
                            <p className="font-['Inter'] text-sm text-[#464555] mb-4 line-clamp-2">
                              {course.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#dce2f3]">
                            <div className="flex items-center gap-4 text-[#c7c4d8]">
                              <div className="flex items-center gap-1" title="Modules">
                                <Layers className="w-4 h-4" />
                                <span className="font-medium text-sm">{course.modulesCount}</span>
                              </div>
                              <div className="flex items-center gap-1" title="Enrolled Students">
                                <Users className="w-4 h-4" />
                                <span className="font-medium text-sm">{course.enrolledStudentsCount}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => showToast(`Opening course editor for ${course.title}...`)}
                              className="text-[#3525cd] font-medium text-sm hover:text-[#4f46e5] flex items-center gap-1 cursor-pointer"
                            >
                              Continue Editing <Edit className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  }

                  const categoryBadgeStyles = {
                    Leadership: 'bg-[#8a4cfc] text-white',
                    Technical: 'bg-[#c9e6ff] text-[#001e2f]',
                    'Soft Skills': 'bg-[#ffdad6] text-[#93000a]',
                    Draft: 'bg-[#dce2f3] text-[#464555]',
                  }[course.category] || 'bg-[#e2dfff] text-[#0f0069]';

                  return (
                    <article
                      key={course.id}
                      className="bg-white rounded-xl shadow-xs border border-[#dce2f3] overflow-hidden group hover:shadow-md transition-all hover:-translate-y-1 flex flex-col justify-between"
                    >
                      <div className="h-48 w-full relative overflow-hidden bg-[#e2e8f8]">
                        {course.image ? (
                          <img
                            src={course.image}
                            alt={course.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#e2dfff] flex items-center justify-center text-[#3525cd]">
                            <BookOpen className="w-12 h-12" />
                          </div>
                        )}
                        <div
                          className={`absolute top-3 left-3 font-semibold text-xs px-2.5 py-1 rounded-md backdrop-blur-xs bg-opacity-90 ${categoryBadgeStyles}`}
                        >
                          {course.category}
                        </div>
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-['Poppins'] text-xl font-semibold text-[#151c27] mb-2">
                            {course.title}
                          </h3>
                          <p className="font-['Inter'] text-sm text-[#464555] mb-4 line-clamp-2">
                            {course.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#dce2f3]">
                          <div className="flex items-center gap-4 text-[#777587]">
                            <div className="flex items-center gap-1" title="Modules">
                              <Layers className="w-4 h-4" />
                              <span className="font-medium text-sm">{course.modulesCount}</span>
                            </div>
                            <div className="flex items-center gap-1" title="Enrolled Students">
                              <Users className="w-4 h-4" />
                              <span className="font-medium text-sm">
                                {course.enrolledStudentsCount.toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => showToast(`Managing course settings for ${course.title}`)}
                            className="text-[#3525cd] font-medium text-sm hover:text-[#4f46e5] flex items-center gap-1 cursor-pointer"
                          >
                            Manage <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* FINANCE TAB */}
          {activeTab === 'finance' && (
            <div className="space-y-8">
              {/* Page Header & Actions */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="font-['Poppins'] text-3xl md:text-4xl font-bold text-[#151c27] mb-1">
                    Financial Overview
                  </h2>
                  <p className="font-['Inter'] text-base md:text-lg text-[#464555]">
                    Manage revenue, track pending fees, and monitor transactions.
                  </p>
                </div>
                <button
                  onClick={() => showToast('Fee Structure Setup configuration opened')}
                  className="flex items-center gap-2 px-4 py-2 bg-[#f0f3ff] border border-[#dce2f3] text-[#3525cd] rounded-lg font-medium text-sm hover:bg-[#e2e8f8] transition-colors cursor-pointer shadow-xs"
                >
                  <Settings className="w-4.5 h-4.5" />
                  <span>Fee Structure Setup</span>
                </button>
              </div>

              {/* Bento Grid: Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Revenue */}
                <div className="bg-white rounded-xl p-6 shadow-xs border border-[#dce2f3]/80 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <p className="font-['Inter'] text-xs font-semibold text-[#464555] uppercase tracking-wider">
                      Total Revenue
                    </p>
                    <div className="w-10 h-10 rounded-full bg-[#4f46e5]/10 flex items-center justify-center text-[#4f46e5]">
                      <Wallet className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-['Poppins'] text-3xl md:text-4xl font-bold text-[#151c27] mb-2">
                    ₹12,45,000.00
                  </h3>
                  <p className="font-['Inter'] text-xs font-medium text-[#004d70] flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    <span>+12.5% from last month</span>
                  </p>
                </div>

                {/* Pending Fees */}
                <div className="bg-white rounded-xl p-6 shadow-xs border border-[#dce2f3]/80 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <p className="font-['Inter'] text-xs font-semibold text-[#464555] uppercase tracking-wider">
                      Pending Fees
                    </p>
                    <div className="w-10 h-10 rounded-full bg-[#ffdad6]/60 flex items-center justify-center text-[#ba1a1a]">
                      <Clock className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-['Poppins'] text-3xl md:text-4xl font-bold text-[#151c27] mb-2">
                    ₹1,82,500.00
                  </h3>
                  <p className="font-['Inter'] text-xs font-medium text-[#ba1a1a] flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Across 42 students</span>
                  </p>
                </div>

                {/* Collection Efficiency */}
                <div className="bg-white rounded-xl p-6 shadow-xs border border-[#dce2f3]/80 flex flex-col justify-between items-center hover:shadow-md transition-all">
                  <p className="font-['Inter'] text-xs font-semibold text-[#464555] uppercase tracking-wider self-start w-full mb-2">
                    Collection Efficiency
                  </p>
                  <div className="relative w-24 h-24 flex items-center justify-center my-1">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-[#dce2f3]"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                      />
                      <path
                        className="text-[#3525cd]"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeDasharray="87, 100"
                        strokeLinecap="round"
                        strokeWidth="3.5"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-['Poppins'] text-2xl font-bold text-[#151c27]">87%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Complex Layout: Charts & Tables */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Trend Line / Bar Chart */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-xs border border-[#dce2f3]/80 p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-['Poppins'] text-xl font-semibold text-[#151c27]">
                      Revenue Trend
                    </h3>
                    <select
                      value={revenueTimeRange}
                      onChange={(e) => setRevenueTimeRange(e.target.value)}
                      className="bg-[#f0f3ff] border border-[#dce2f3] rounded-lg px-3 py-1.5 text-xs font-medium text-[#151c27] focus:ring-[#3525cd] focus:border-[#3525cd] outline-none cursor-pointer font-['Inter']"
                    >
                      <option>Last 12 Months</option>
                      <option>Last 6 Months</option>
                      <option>Current Quarter</option>
                    </select>
                  </div>

                  {/* Chart Graphic Area */}
                  <div className="w-full bg-[#f0f3ff]/40 rounded-xl border border-dashed border-[#c7c4d8]/40 flex items-end justify-between px-4 sm:px-6 pt-10 pb-4 relative min-h-[260px]">
                    {/* Grid Lines */}
                    <div className="absolute inset-0 flex flex-col justify-between px-6 py-4 pointer-events-none">
                      <div className="w-full h-px bg-[#dce2f3]/60"></div>
                      <div className="w-full h-px bg-[#dce2f3]/60"></div>
                      <div className="w-full h-px bg-[#dce2f3]/60"></div>
                      <div className="w-full h-px bg-[#dce2f3]/60"></div>
                    </div>

                    {/* Bars Representation */}
                    {[
                      { month: 'Jan', val: '₹82,000', pct: '40%' },
                      { month: 'Feb', val: '₹98,000', pct: '50%' },
                      { month: 'Mar', val: '₹91,000', pct: '45%' },
                      { month: 'Apr', val: '₹1,14,000', pct: '60%' },
                      { month: 'May', val: '₹1,42,000', pct: '75%' },
                      { month: 'Jun', val: '₹1,28,000', pct: '65%' },
                      { month: 'Jul', val: '₹1,56,000', pct: '80%' },
                      { month: 'Aug', val: '₹1,82,500', pct: '95%' },
                    ].map((b, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-2 group relative z-10 flex-1 max-w-[48px]">
                        {/* Tooltip on hover */}
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-[#151c27] text-white text-[10px] font-semibold py-1 px-2 rounded pointer-events-none whitespace-nowrap shadow-md z-20">
                          {b.val}
                        </div>
                        <div className="w-full bg-[#3525cd]/15 rounded-t-md border-t-2 border-[#3525cd] group-hover:bg-[#3525cd]/35 transition-colors" style={{ height: b.pct, minHeight: '30px' }}></div>
                        <span className="text-xs text-[#777587] font-medium font-['Inter']">{b.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white rounded-xl shadow-xs border border-[#dce2f3]/80 flex flex-col overflow-hidden">
                  <div className="p-6 border-b border-[#dce2f3] flex justify-between items-center">
                    <h3 className="font-['Poppins'] text-xl font-semibold text-[#151c27]">
                      Recent Transactions
                    </h3>
                    <button
                      onClick={() => showToast('Opening complete transaction ledger...')}
                      className="font-['Inter'] text-xs font-semibold text-[#3525cd] hover:underline cursor-pointer"
                    >
                      View All
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-[#dce2f3]/60">
                    {[
                      {
                        name: 'Aisha Sharma',
                        method: 'UPI',
                        date: 'Oct 12',
                        amount: '+₹4,500.00',
                        status: 'Success',
                        icon: <Smartphone className="w-3.5 h-3.5" />,
                        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtZo9bSKTFRePWWHuvBDWSnz6y3V1EDBnkk-FOrWe02DNQ6YfzfB0aQk_F1gS56LORMmNHAc_i41iwULLg9B76HnkOKWwh4VpkDIIASAeFnd2nPU4DDSJZ99N43wLsL7yTHzDWfdrrBtVpfvrCGF3LtsIswuQeDEPwEDkM_OlC-CBN5xt_kXhoLC1yiP7mhQ8x-KtQEj6PjglNn_NXAKQstt-MVp9ac6QOsTFmJtc9nuuQs9IcSGTO',
                      },
                      {
                        name: 'Rahul Verma',
                        method: 'Card',
                        date: 'Oct 11',
                        amount: '+₹12,000.00',
                        status: 'Success',
                        icon: <CreditCard className="w-3.5 h-3.5" />,
                        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhkE0G-w9TsJZb8rhrUciRL4J_TlalYk0QHWKrZQKYRQpb5AlpGk8Bc_-PJhRifpuMK2lq2czrmOFwtLr8aUpbEHr4iCHwe9z8PxEEeUjyIUOJhmet4e8NxHwktBbIO_qZCDqKm1jh8jAqHZw_LCHnExlYVMKfpAMGLudFtisNODTKSIlQkU-_su2hVGKB4MsTDVYDqyDPaW889CPKc79U5pwe-SCUPvXcb0OqVkMUMMitB6CjHenK',
                      },
                      {
                        name: 'Priya Patel',
                        method: 'Cash',
                        date: 'Oct 10',
                        amount: '+₹3,000.00',
                        status: 'Success',
                        icon: <Wallet className="w-3.5 h-3.5" />,
                        avatar: null,
                      },
                      {
                        name: 'Karan Kapoor',
                        method: 'Card',
                        date: 'Oct 09',
                        amount: '+₹8,000.00',
                        status: 'Processing',
                        icon: <CreditCard className="w-3.5 h-3.5" />,
                        avatar: null,
                      },
                    ].map((tx, i) => (
                      <div
                        key={i}
                        onClick={() => showToast(`Transaction details for ${tx.name} (${tx.amount})`)}
                        className="p-4 hover:bg-[#f0f3ff]/50 transition-colors flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          {tx.avatar ? (
                            <img
                              src={tx.avatar}
                              alt={tx.name}
                              className="w-10 h-10 rounded-full object-cover border border-[#dce2f3]"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-[#e2dfff] text-[#0f0069] flex items-center justify-center font-bold text-sm">
                              {tx.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')}
                            </div>
                          )}
                          <div>
                            <p className="font-['Inter'] text-sm font-semibold text-[#151c27]">
                              {tx.name}
                            </p>
                            <p className="font-['Inter'] text-xs text-[#777587] flex items-center gap-1 mt-0.5">
                              {tx.icon}
                              <span>{tx.method} • {tx.date}</span>
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="font-['Inter'] text-sm font-bold text-[#151c27]">
                            {tx.amount}
                          </p>
                          <span
                            className={`inline-block px-2 py-0.5 mt-1 rounded text-[10px] font-semibold ${
                              tx.status === 'Success'
                                ? 'bg-[#c9e6ff]/60 text-[#004d70]'
                                : 'bg-[#dce2f3] text-[#464555]'
                            }`}
                          >
                            {tx.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* AI CHURN TAB */}
          {activeTab === 'churn' && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#3525cd] bg-[#e2dfff] px-3 py-1 rounded-full mb-2 inline-block">
                  Predictive AI Engine
                </span>
                <h2 className="text-2xl font-bold text-gray-900 font-['Poppins']">
                  AI Churn Analysis & Student Retention
                </h2>
                <p className="text-sm text-gray-500">
                  Predict student churn before it happens with behavior analysis & automated outreach recommendations.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <div className="bg-white p-5 rounded-2xl border border-[#dce2f3] shadow-2xs space-y-3">
                  <h3 className="font-bold text-gray-900 font-['Poppins'] text-sm mb-2">Select Student to Analyze</h3>
                  {students.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => handleRunChurnAnalysis(s)}
                      className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        selectedStudentForChurn.id === s.id
                          ? 'border-[#3525cd] bg-[#f0f3ff]'
                          : 'border-gray-100 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img src={s.avatar} alt={s.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{s.name}</p>
                          <p className="text-xs text-gray-500">{s.program}</p>
                        </div>
                      </div>

                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          s.riskLevel === 'High'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {s.riskLevel} Risk
                      </span>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-[#dce2f3] shadow-2xs space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedStudentForChurn.avatar}
                        alt={selectedStudentForChurn.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#3525cd]"
                      />
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 font-['Poppins']">
                          {selectedStudentForChurn.name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {selectedStudentForChurn.program} • Last Session: {selectedStudentForChurn.lastSessionDaysAgo} days ago
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRunChurnAnalysis(selectedStudentForChurn)}
                      disabled={isAnalyzingChurn}
                      className="bg-[#3525cd] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#4f46e5] flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzingChurn ? 'animate-spin' : ''}`} />
                      <span>{isAnalyzingChurn ? 'Analyzing...' : 'Re-run Gemini AI Analysis'}</span>
                    </button>
                  </div>

                  {churnAnalysisResult ? (
                    <div className="bg-[#f9f9ff] border border-[#3525cd]/30 p-5 rounded-xl space-y-3">
                      <div className="flex items-center gap-2 text-[#3525cd] font-bold text-sm">
                        <Zap className="w-4 h-4" />
                        <span>Gemini AI Recommendation</span>
                      </div>
                      <p className="text-sm text-gray-800 leading-relaxed font-['Inter']">
                        {churnAnalysisResult.recommendation}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-blue-50 p-4 rounded-xl text-xs text-blue-900">
                      Click "Re-run Gemini AI Analysis" above to process live engagement metrics.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ATTENDANCE TAB */}
          {activeTab === 'attendance' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold font-['Poppins'] text-gray-900">QR Attendance Log</h2>
                <p className="text-sm text-gray-500 font-['Inter']">Scan student QR cards or log attendance manually.</p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-[#dce2f3] text-center space-y-4">
                  <div className="w-14 h-14 bg-[#e2dfff] text-[#3525cd] rounded-2xl flex items-center justify-center mx-auto">
                    <QrCode className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-gray-900 font-['Poppins']">Simulate Student Check-In</h3>
                  <div className="space-y-2">
                    {students.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => handleSimulateQRScan(s.name)}
                        disabled={qrScanning}
                        className="w-full py-2.5 px-3 bg-gray-50 hover:bg-[#f0f3ff] border border-gray-200 rounded-xl text-xs font-bold text-gray-800 cursor-pointer flex items-center justify-between"
                      >
                        <span>Scan {s.name}</span>
                        <QrCode className="w-3.5 h-3.5 text-[#3525cd]" />
                      </button>
                    ))}
                  </div>

                  {qrSuccessMessage && (
                    <div className="p-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold">
                      {qrSuccessMessage}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-[#dce2f3] space-y-4">
                  <h3 className="font-bold text-gray-900 font-['Poppins']">Live Attendance Log</h3>
                  <div className="space-y-2">
                    {attendance.map((rec) => (
                      <div key={rec.id} className="p-3.5 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-between">
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{rec.studentName}</p>
                          <p className="text-xs text-gray-500">{rec.method} • {rec.date} at {rec.time}</p>
                        </div>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
                          {rec.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MOBILE TAB */}
          {activeTab === 'mobile' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold font-['Poppins'] text-gray-900">Mobile App Simulator</h2>
                <p className="text-sm text-gray-500">Preview the student & coach mobile app experience.</p>
              </div>

              <div className="flex justify-center">
                <div className="w-80 h-[580px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl p-4 flex flex-col justify-between text-white relative">
                  <div className="w-24 h-4 bg-black rounded-full mx-auto mb-3"></div>

                  <div className="flex-1 overflow-y-auto space-y-3 text-gray-800 bg-white rounded-2xl p-3 text-xs">
                    <div className="flex flex-col h-full justify-between">
                      <div className="space-y-2 overflow-y-auto">
                        <p className="text-[10px] text-gray-400 text-center font-bold">CoachFlow Student App</p>
                        {mobileChatHistory.map((m, idx) => (
                          <div
                            key={idx}
                            className={`p-2.5 rounded-xl max-w-[85%] ${
                              m.sender === 'Coach'
                                ? 'bg-[#3525cd] text-white ml-auto'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            <p>{m.text}</p>
                            <span className="text-[9px] opacity-70 block mt-0.5 text-right">{m.time}</span>
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleSendMobileMessage} className="flex gap-1.5 pt-2 border-t border-gray-100">
                        <input
                          type="text"
                          value={mobileMessageInput}
                          onChange={(e) => setMobileMessageInput(e.target.value)}
                          placeholder="Type reply..."
                          className="flex-1 bg-gray-100 px-2.5 py-1.5 rounded-lg text-xs outline-none text-gray-900"
                        />
                        <button type="submit" className="bg-[#3525cd] text-white p-1.5 rounded-lg">
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* AI CHAT TAB */}
          {activeTab === 'ai-chat' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold font-['Poppins'] text-gray-900">AI Coach Assistant</h2>
                <p className="text-sm text-gray-500">Ask strategic questions regarding batch performance, fee collection, or curriculum planning.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#dce2f3] flex flex-col h-[500px]">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                  {chatMessages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {m.role === 'assistant' && (
                        <div className="w-8 h-8 bg-[#3525cd] text-white rounded-full flex items-center justify-center shrink-0">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}
                      <div
                        className={`p-4 rounded-2xl max-w-[80%] text-sm font-['Inter'] leading-relaxed ${
                          m.role === 'user'
                            ? 'bg-[#3525cd] text-white'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendAIChat} className="flex gap-2 pt-3 border-t border-gray-100">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask CoachFlow AI..."
                    className="flex-1 bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl text-sm outline-none focus:border-[#3525cd]"
                  />
                  <button
                    type="submit"
                    disabled={isSendingChat}
                    className="bg-[#3525cd] text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-[#4f46e5] flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: New Student Admission */}
      {showAdmissionModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 font-['Inter']">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-xl font-bold text-gray-900 font-['Poppins']">New Student Admission</h3>
              <button onClick={() => setShowAdmissionModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAdmission} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Student Full Name</label>
                <input
                  type="text"
                  required
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="e.g. Ananya Roy"
                  className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none focus:border-[#3525cd]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Course Program</label>
                <select
                  value={newStudentCourse}
                  onChange={(e) => setNewStudentCourse(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none"
                >
                  <option>Full Stack Web</option>
                  <option>Advanced Java</option>
                  <option>UI/UX Masterclass</option>
                  <option>Data Science & AI</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Batch</label>
                  <select
                    value={newStudentBatch}
                    onChange={(e) => setNewStudentBatch(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 px-3 py-2.5 rounded-xl text-sm outline-none"
                  >
                    <option>Morning B1</option>
                    <option>Evening E1</option>
                    <option>Weekend W2</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Fee Amount (₹)</label>
                  <input
                    type="text"
                    value={newStudentFee}
                    onChange={(e) => setNewStudentFee(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 px-3 py-2.5 rounded-xl text-sm outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAdmissionModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#3525cd] text-white hover:bg-[#4f46e5] shadow-md shadow-[#3525cd]/20"
                >
                  Submit Admission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Send Notice */}
      {showNoticeModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 font-['Inter']">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-xl font-bold text-gray-900 font-['Poppins']">Broadcast Notice</h3>
              <button onClick={() => setShowNoticeModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSendNotice} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Target Batch</label>
                <select
                  value={noticeBatch}
                  onChange={(e) => setNoticeBatch(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none"
                >
                  <option>All Batches</option>
                  <option>Advanced Java (Morning B1)</option>
                  <option>UI/UX Masterclass (Weekend W2)</option>
                  <option>Full Stack Web (Evening E1)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Notice Title</label>
                <input
                  type="text"
                  required
                  value={noticeTitle}
                  onChange={(e) => setNoticeTitle(e.target.value)}
                  placeholder="e.g. Schedule Revision for Diwali Break"
                  className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Message Content</label>
                <textarea
                  rows={3}
                  required
                  value={noticeContent}
                  onChange={(e) => setNoticeContent(e.target.value)}
                  placeholder="Details for students..."
                  className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNoticeModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#3525cd] text-white hover:bg-[#4f46e5]"
                >
                  Broadcast Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Create Course */}
      {showCourseModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 font-['Inter']">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-xl font-bold text-gray-900 font-['Poppins']">Publish New Course</h3>
              <button onClick={() => setShowCourseModal(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCourse} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Course Title</label>
                <input
                  type="text"
                  required
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  placeholder="e.g. AI Prompt Engineering Bootcamp"
                  className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none focus:border-[#3525cd]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Category</label>
                <select
                  value={courseCategory}
                  onChange={(e) => setCourseCategory(e.target.value as any)}
                  className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none focus:border-[#3525cd]"
                >
                  <option value="Leadership">Leadership</option>
                  <option value="Technical">Technical</option>
                  <option value="Soft Skills">Soft Skills</option>
                  <option value="Draft">Draft (Work in Progress)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={courseDescription}
                  onChange={(e) => setCourseDescription(e.target.value)}
                  placeholder="Brief summary of syllabus and learning outcomes..."
                  className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-[#3525cd]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Fee (₹)</label>
                  <input
                    type="text"
                    required
                    value={courseFee}
                    onChange={(e) => setCourseFee(e.target.value)}
                    placeholder="25,000"
                    className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none focus:border-[#3525cd]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Duration</label>
                  <input
                    type="text"
                    value={courseDuration}
                    onChange={(e) => setCourseDuration(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none focus:border-[#3525cd]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCourseModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#3525cd] text-white hover:bg-[#4f46e5] cursor-pointer shadow-sm"
                >
                  Publish Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
