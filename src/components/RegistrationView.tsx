import React, { useState } from 'react';
import {
  GraduationCap,
  User,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Star,
  HelpCircle,
  X,
  CheckCircle2,
  Gift,
  Award,
} from 'lucide-react';

interface RegistrationViewProps {
  onSuccess: () => void;
  onOpenLogin: () => void;
  onBackToLanding: () => void;
}

export const RegistrationView: React.FC<RegistrationViewProps> = ({
  onSuccess,
  onOpenLogin,
  onBackToLanding,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [referralCode, setReferralCode] = useState('STU-REF-2024');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess();
    }, 800);
  };

  return (
    <div className="w-full min-h-screen flex font-['Inter'] text-[#151c27] bg-[#ffffff] antialiased selection:bg-[#4f46e5]/20 selection:text-[#4f46e5]">
      {/* Left Pane (Hero & Value Prop) */}
      <div className="hidden lg:flex w-[45%] bg-gradient-to-br from-[#4f46e5] via-[#3525cd] to-[#25005a] relative flex-col justify-between p-10 overflow-hidden text-white">
        {/* Abstract glowing circular background accents */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.2) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        ></div>
        <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-white blur-[120px] opacity-10 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-400 blur-[100px] opacity-20 pointer-events-none"></div>

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-105 transition-transform border border-white/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="font-['Poppins'] text-2xl font-bold tracking-tight text-white block">
                CoachFlow
              </span>
              <span className="text-[11px] text-indigo-200 font-medium">Student Portal</span>
            </div>
          </button>

          <button
            onClick={onBackToLanding}
            className="text-xs font-semibold text-indigo-200 hover:text-white transition-colors bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 cursor-pointer"
          >
            ← Back to Home
          </button>
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 my-auto max-w-lg mx-auto w-full py-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-100 text-xs font-semibold mb-6 backdrop-blur-md">
            <Award className="w-4 h-4 text-amber-300" />
            <span>Exclusive Student Referral Program</span>
          </div>

          <h1 className="font-['Poppins'] text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
            Join CoachFlow & Unlock Your Rewards.
          </h1>
          <p className="font-['Inter'] text-indigo-100 text-base xl:text-lg mb-8 leading-relaxed opacity-90">
            Start your learning journey today and claim your referral bonus. Join thousands of students mastering new skills.
          </p>

          {/* Floating Card Graphic */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#006693] flex items-center justify-center text-[#b8e0ff] shadow-inner shrink-0">
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-['Poppins'] font-semibold text-white text-lg mb-0.5">
                  Referral Credit Received
                </h3>
                <p className="font-['Inter'] text-sm text-indigo-200 opacity-90">
                  ₹500 Course Credit Applied to Account
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-indigo-200 opacity-70 font-['Inter'] text-xs">
          © 2024 CoachFlow Inc. All rights reserved.
        </div>
      </div>

      {/* Right Pane (Signup Form) */}
      <div className="w-full lg:w-[55%] flex flex-col justify-between p-6 sm:p-10 lg:p-16 bg-white relative overflow-y-auto min-h-screen">
        {/* Top Header Row for Mobile */}
        <div className="lg:hidden flex items-center justify-between mb-8">
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-2 text.primary-container font-bold text-2xl font-['Poppins'] text-[#3525cd]"
          >
            <div className="w-9 h-9 rounded-lg bg-[#3525cd] text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span>CoachFlow</span>
          </button>
          <button
            onClick={onBackToLanding}
            className="text-xs font-semibold text-gray-500 hover:text-[#3525cd] transition-colors"
          >
            ← Home
          </button>
        </div>

        {/* Center Form Box */}
        <div className="w-full max-w-md mx-auto my-auto">
          {/* Header */}
          <div className="text-left mb-6">
            <h2 className="font-['Poppins'] text-3xl font-bold text-[#151c27] mb-2">
              Create your student account
            </h2>
            <p className="font-['Inter'] text-sm text-[#464555]">
              Sign up to claim your referral rewards.
            </p>
          </div>

          {/* Referral Code Applied Badge */}
          <div className="mb-6 p-3.5 bg-[#f0f3ff] rounded-xl border border-[#dce2f3] flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#006693]/10 text-[#006693] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-[#006693]" />
            </div>
            <div className="flex-1">
              <span className="font-['Inter'] text-xs text-[#464555] block">
                Referral Code Applied:{' '}
                <strong className="text-[#151c27] font-semibold">{referralCode}</strong>
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block font-['Inter'] text-xs font-semibold text-[#151c27] mb-1" htmlFor="fullName">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#777587]">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Rivers"
                  className="block w-full pl-10 pr-3.5 py-2.5 border border-[#c7c4d8] rounded-lg bg-white text-[#151c27] placeholder-[#777587] text-sm font-['Inter'] focus:ring-2 focus:ring-[#4f46e5]/20 focus:border-[#4f46e5] outline-none transition-all"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block font-['Inter'] text-xs font-semibold text-[#151c27] mb-1" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#777587]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="block w-full pl-10 pr-3.5 py-2.5 border border-[#c7c4d8] rounded-lg bg-white text-[#151c27] placeholder-[#777587] text-sm font-['Inter'] focus:ring-2 focus:ring-[#4f46e5]/20 focus:border-[#4f46e5] outline-none transition-all"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block font-['Inter'] text-xs font-semibold text-[#151c27] mb-1" htmlFor="phone">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#777587]">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="block w-full pl-10 pr-3.5 py-2.5 border border-[#c7c4d8] rounded-lg bg-white text-[#151c27] placeholder-[#777587] text-sm font-['Inter'] focus:ring-2 focus:ring-[#4f46e5]/20 focus:border-[#4f46e5] outline-none transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block font-['Inter'] text-xs font-semibold text-[#151c27] mb-1" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#777587]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-2.5 border border-[#c7c4d8] rounded-lg bg-white text-[#151c27] placeholder-[#777587] text-sm font-['Inter'] focus:ring-2 focus:ring-[#4f46e5]/20 focus:border-[#4f46e5] outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#777587] hover:text-[#4f46e5] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-[#4f46e5] hover:bg-[#3525cd] text-white font-semibold text-sm py-3 px-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer disabled:opacity-70"
              >
                <span>{isSubmitting ? 'Registering Account...' : 'Sign Up & Claim Bonus'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="flex items-center my-5">
            <div className="flex-grow border-t border-[#dce2f3]"></div>
            <span className="px-3 font-['Inter'] text-[11px] font-semibold text-[#777587] uppercase tracking-wider">
              Or sign up with
            </span>
            <div className="flex-grow border-t border-[#dce2f3]"></div>
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={onSuccess}
              className="flex items-center justify-center gap-2 bg-white border border-[#c7c4d8] rounded-lg py-2.5 px-4 hover:bg-[#f0f3ff] transition-colors shadow-2xs cursor-pointer font-['Inter'] text-xs font-medium text-[#151c27]"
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
              className="flex items-center justify-center gap-2 bg-white border border-[#c7c4d8] rounded-lg py-2.5 px-4 hover:bg-[#f0f3ff] transition-colors shadow-2xs cursor-pointer font-['Inter'] text-xs font-medium text-[#151c27]"
            >
              <svg className="w-4 h-4 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
              </svg>
              <span>Facebook</span>
            </button>
          </div>

          {/* Footer Links */}
          <div className="text-center space-y-2">
            <p className="font-['Inter'] text-xs text-[#464555]">
              Already have an account?{' '}
              <button
                type="button"
                onClick={onOpenLogin}
                className="text-[#4f46e5] font-semibold hover:underline cursor-pointer"
              >
                Log in
              </button>
            </p>
            <p className="font-['Inter'] text-[11px] text-[#777587]">
              By signing up, you agree to our{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Terms of Service: CoachFlow student terms apply.'); }} className="underline hover:text-[#151c27]">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy Policy: Your data is protected by CoachFlow privacy rules.'); }} className="underline hover:text-[#151c27]">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>

        {/* Trusted By */}
        <div className="mt-8 pt-4 border-t border-[#dce2f3]">
          <p className="text-center font-['Inter'] text-[10px] font-semibold text-[#777587] uppercase tracking-widest mb-3">
            Trusted by industry leaders
          </p>
          <div className="flex justify-center items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <div className="flex items-center gap-1.5 font-bold text-gray-700 text-sm font-['Poppins']">
              <ShieldCheck className="w-4 h-4 text-[#4f46e5]" /> ACADEMY
            </div>
            <div className="flex items-center gap-1.5 font-bold text-gray-700 text-sm font-['Poppins']">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> MENTOR.LY
            </div>
          </div>
        </div>
      </div>

      {/* Floating Help Icon */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowHelpModal(!showHelpModal)}
          className="w-12 h-12 bg-white rounded-full shadow-lg border border-[#dce2f3] flex items-center justify-center text-[#4f46e5] hover:bg-[#f0f3ff] transition-all focus:outline-none cursor-pointer group"
          aria-label="Get Help"
        >
          <HelpCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>

        {showHelpModal && (
          <div className="absolute bottom-16 right-0 w-72 bg-white rounded-2xl shadow-2xl border border-[#dce2f3] p-4 space-y-2 text-xs text-[#464555] animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-center justify-between font-bold text-[#151c27] border-b border-[#dce2f3] pb-2 font-['Poppins']">
              <span>Student Support</span>
              <button
                onClick={() => setShowHelpModal(false)}
                className="text-[#777587] hover:text-[#151c27] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[#151c27] font-medium font-['Inter']">Need help claiming your referral bonus?</p>
            <p className="font-['Inter']">Our student support team is online 24/7. Reach out via email at support@coachflow.ai.</p>
          </div>
        )}
      </div>
    </div>
  );
};

