import React, { useState } from 'react';
import { X, Sparkles, ArrowRight, Lock } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onOpenRegister?: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onOpenRegister,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-2 rounded-full cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <span className="text-2xl font-extrabold text-[#4f46e5] font-['Poppins'] block mb-2">
            CoachFlow
          </span>
          <h3 className="text-xl font-bold text-gray-900 font-['Poppins']">
            {isSignUp ? 'Create Your Coach Account' : 'Welcome Back Coach'}
          </h3>
          <p className="text-xs text-gray-500 mt-1 font-['Inter']">
            {isSignUp
              ? 'Start your 14-day free trial with AI automation'
              : 'Log in to access your client dashboard and AI insights'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="coach@academy.com"
              className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none focus:border-[#4f46e5]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full bg-gray-50 border border-gray-200 px-3.5 py-2.5 rounded-xl text-sm outline-none focus:border-[#4f46e5]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#4f46e5] text-white py-3 rounded-xl font-bold text-sm hover:bg-[#4f46e5]/90 transition-colors shadow-md shadow-[#4f46e5]/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{isSignUp ? 'Start Free Trial' : 'Access Portal'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center border-t border-gray-100 pt-4">
          <button
            onClick={() => {
              if (onOpenRegister) {
                onClose();
                onOpenRegister();
              } else {
                setIsSignUp(!isSignUp);
              }
            }}
            className="text-xs text-[#4f46e5] font-semibold hover:underline cursor-pointer"
          >
            {isSignUp
              ? 'Already have an account? Log In'
              : "Don't have an account? Sign Up Free"}
          </button>
        </div>
      </div>
    </div>
  );
};
