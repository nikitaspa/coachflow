import React, { useState } from 'react';
import {
  Brain,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  TrendingUp,
  Calendar,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Star,
  GraduationCap,
  Gift,
  Building2,
} from 'lucide-react';

interface LoginViewProps {
  onSuccess: () => void;
  onSuccessStudent?: () => void;
  onSuccessSuperAdmin?: () => void;
  onOpenRegister: () => void;
  onBackToLanding: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onSuccess,
  onSuccessStudent,
  onSuccessSuperAdmin,
  onOpenRegister,
  onBackToLanding,
}) => {
  const [role, setRole] = useState<'student' | 'coach' | 'super-admin'>('student');
  const [email, setEmail] = useState('rohan.sharma@student.com');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (role === 'super-admin' && onSuccessSuperAdmin) {
        onSuccessSuperAdmin();
      } else if (role === 'student' && onSuccessStudent) {
        onSuccessStudent();
      } else {
        onSuccess();
      }
    }, 600);
  };

  const handleSendOTP = () => {
    if (!email) {
      alert('Please enter your email address first to receive a Quick Login OTP.');
      return;
    }
    setOtpSent(true);
    setTimeout(() => {
      alert(`OTP sent to ${email}. You can now sign in!`);
      onSuccess();
    }, 600);
  };

  return (
    <div className="bg-[#f9f9ff] text-[#151c27] font-['Inter'] min-h-screen flex selection:bg-[#4f46e5] selection:text-white w-full">
      {/* Left Hero Section (Desktop) */}
      <div className="hidden lg:flex w-5/12 flex-col justify-between bg-gradient-to-br from-[#1e1b4b] to-[#4f46e5] p-8 lg:p-12 relative overflow-hidden text-white">
        {/* Background Pattern */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        ></div>

        {/* Branding */}
        <div className="relative z-10 flex items-center gap-3">
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
          >
            <div className="bg-white/10 p-2 rounded-xl backdrop-blur-md group-hover:scale-105 transition-transform">
              <Brain className="w-8 h-8 text-white fill-white/20" />
            </div>
            <span className="font-['Poppins'] text-2xl font-bold tracking-tight text-white">
              CoachFlow
            </span>
          </button>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 my-auto max-w-md pt-8">
          <h1 className="font-['Poppins'] text-4xl lg:text-5xl font-extrabold leading-tight text-white mb-6">
            Elevate your coaching business to the elite tier.
          </h1>
          <p className="text-indigo-200 text-base lg:text-lg leading-relaxed mb-8">
            Comprehensive management suite designed exclusively for top-tier professional coaches and academies.
          </p>

          {/* Mockup Image Overlay */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 aspect-video mb-8 group cursor-pointer hover:border-white/40 transition-all">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyrxj3PnyHnAlp3jtXEVBUum7Sf-gINmvEkBeHfiMnYI5nLtmdiLwuTZASOuauhbBKBV_Jlp-BBPUOiE-bTq5tBUL3x4kWXOF4rtA1X9bMDbytk3B_Wsb_V3Yf0LuaXiJmjiJLQb28GHgJHBkuRyI0DhYTzRuHtDMCSDQiDLQV-hJ5TEi-lsqMCrXD9yzrO2-h4ZYAry8p4J2JZLa7dAPXc3rqzfzSGEKZQSOgBfFnBhGgMiRnqAcH"
              alt="CoachFlow Dashboard Interface"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 via-transparent to-transparent flex items-end p-4">
              <span className="text-xs font-semibold text-indigo-100 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-300" />
                Live Coach Portal Preview Active
              </span>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="relative z-10 grid grid-cols-2 gap-4 mt-auto pt-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-white hover:bg-white/20 transition-all">
            <TrendingUp className="w-6 h-6 mb-2 text-indigo-300" />
            <h3 className="font-['Poppins'] font-semibold text-sm mb-1">Real-time Analytics</h3>
            <p className="text-xs text-white/70">Track client progress and revenue growth instantly.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-white hover:bg-white/20 transition-all">
            <Calendar className="w-6 h-6 mb-2 text-indigo-300" />
            <h3 className="font-['Poppins'] font-semibold text-sm mb-1">Smart Scheduling</h3>
            <p className="text-xs text-white/70">Automated booking that eliminates double-booking errors.</p>
          </div>
        </div>
      </div>

      {/* Right Login Section */}
      <div className="w-full lg:w-7/12 flex flex-col justify-between px-6 md:px-12 lg:px-20 py-10 bg-white overflow-y-auto">
        {/* Mobile Logo Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-2 text-[#3525cd] font-bold text-2xl font-['Poppins']"
          >
            <div className="bg-[#3525cd] text-white p-1.5 rounded-lg">
              <Brain className="w-6 h-6" />
            </div>
            <span>CoachFlow</span>
          </button>
          <button
            onClick={onBackToLanding}
            className="text-xs font-semibold text-gray-500 hover:text-[#3525cd] transition-colors"
          >
            ← Back to Home
          </button>
        </div>

        {/* Center Form Container */}
        <div className="max-w-md w-full mx-auto my-auto py-4">
          {/* Role Portal Switcher */}
          <div className="flex rounded-2xl bg-gray-100 p-1 mb-6 border border-gray-200">
            <button
              type="button"
              onClick={() => {
                setRole('student');
                setEmail('rohan.sharma@student.com');
              }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-[11px] font-semibold transition-all cursor-pointer ${
                role === 'student'
                  ? 'bg-white text-[#3525cd] shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
              <span>Student</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setRole('coach');
                setEmail('coach@academy.com');
              }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-[11px] font-semibold transition-all cursor-pointer ${
                role === 'coach'
                  ? 'bg-white text-[#3525cd] shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Brain className="w-3.5 h-3.5 text-[#3525cd]" />
              <span>Coach</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setRole('super-admin');
                setEmail('admin@coachflow.io');
              }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-[11px] font-semibold transition-all cursor-pointer ${
                role === 'super-admin'
                  ? 'bg-white text-[#3525cd] shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-purple-600" />
              <span>Super Admin</span>
            </button>
          </div>

          <div className="mb-6">
            <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
              {role === 'student'
                ? 'Student Sign In Portal'
                : role === 'super-admin'
                ? 'Super Admin Telemetry'
                : 'Welcome Back Coach'}
            </h2>
            <p className="text-xs text-gray-500">
              {role === 'student'
                ? 'Sign in to access your course progress, attendance & wallet credits.'
                : role === 'super-admin'
                ? 'Access global metrics, institute onboardings & platform MRR.'
                : 'Enter your credentials to access your academy management dashboard.'}
            </p>
          </div>

          {/* Quick Demo Student Banner if in Student mode */}
          {role === 'student' && (
            <div className="mb-5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                  🎓
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-900">Demo Student: Rohan Sharma</p>
                  <p className="text-[10px] text-emerald-700">Pre-filled with ₹1,250 wallet balance</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (onSuccessStudent) onSuccessStudent();
                  else onSuccess();
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl cursor-pointer transition-colors shadow-2xs shrink-0"
              >
                Instant Enter
              </button>
            </div>
          )}

          {/* Quick Demo Super Admin Banner */}
          {role === 'super-admin' && (
            <div className="mb-5 p-3.5 bg-purple-50 border border-purple-200 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
                  ⚡
                </div>
                <div>
                  <p className="text-xs font-bold text-purple-900">Super Admin Mode</p>
                  <p className="text-[10px] text-purple-700">1,284 Institutes • $842k MRR</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (onSuccessSuperAdmin) onSuccessSuperAdmin();
                  else onSuccess();
                }}
                className="bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl cursor-pointer transition-colors shadow-2xs shrink-0"
              >
                Instant Enter
              </button>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                {role === 'student' ? 'Student Email Address' : 'Professional Email Address'}
              </label>
              <div className="relative rounded-xl border border-gray-300 bg-white transition-all duration-200 flex items-center focus-within:border-[#4f46e5] focus-within:ring-2 focus-within:ring-[#4f46e5]/20">
                <Mail className="w-5 h-5 text-gray-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@academy.com"
                  className="w-full bg-transparent border-none py-3 pl-11 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none rounded-xl"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-gray-700">Password</label>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Password reset instructions sent to your email.');
                  }}
                  className="text-xs font-semibold text-[#3525cd] hover:underline"
                >
                  Forgot Password?
                </a>
              </div>
              <div className="relative rounded-xl border border-gray-300 bg-white transition-all duration-200 flex items-center focus-within:border-[#4f46e5] focus-within:ring-2 focus-within:ring-[#4f46e5]/20">
                <Lock className="w-5 h-5 text-gray-400 absolute left-3.5 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent border-none py-3 pl-11 pr-11 text-sm text-gray-900 placeholder-gray-400 outline-none rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-gray-400 hover:text-gray-700 p-1 cursor-pointer transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-[#3525cd] border-gray-300 rounded focus:ring-[#3525cd]"
              />
              <label htmlFor="remember" className="ml-2 text-xs font-medium text-gray-600 cursor-pointer">
                Remember me for 30 days
              </label>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#3525cd] text-white font-semibold text-sm py-3 px-4 rounded-xl hover:bg-[#4f46e5] transition-all shadow-md shadow-[#3525cd]/20 flex justify-center items-center gap-2 cursor-pointer disabled:opacity-70"
            >
              <span>{isSubmitting ? 'Signing in...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="mx-4 text-xs font-medium text-gray-400">or continue with</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <button
              type="button"
              onClick={onSuccess}
              className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-gray-200 rounded-xl font-medium text-xs text-gray-700 hover:bg-gray-50 transition-colors shadow-2xs cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                ></path>
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                ></path>
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                ></path>
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                ></path>
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={onSuccess}
              className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-gray-200 rounded-xl font-medium text-xs text-gray-700 hover:bg-gray-50 transition-colors shadow-2xs cursor-pointer"
            >
              <svg className="w-4 h-4 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
              </svg>
              <span>Facebook</span>
            </button>
          </div>

          {/* OTP Option */}
          <button
            type="button"
            onClick={handleSendOTP}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-transparent border border-[#3525cd] text-[#3525cd] rounded-xl font-semibold text-xs hover:bg-[#3525cd]/5 transition-colors mb-6 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Quick Login (OTP)</span>
          </button>

          {/* Sign Up Link */}
          <p className="text-center text-xs text-gray-500 font-medium">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={onOpenRegister}
              className="font-semibold text-[#3525cd] hover:underline cursor-pointer"
            >
              Sign up
            </button>
          </p>
        </div>

        {/* Trusted By Footer */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="text-center text-[10px] font-semibold text-gray-400 tracking-wider uppercase mb-3">
            Trusted by industry leaders
          </p>
          <div className="flex justify-center items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <div className="flex items-center gap-1.5 font-bold text-gray-700 text-sm font-['Poppins']">
              <ShieldCheck className="w-4 h-4 text-[#3525cd]" /> ACADEMY
            </div>
            <div className="flex items-center gap-1.5 font-medium text-gray-700 text-sm font-['Poppins']">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> MENTOR.LY
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
