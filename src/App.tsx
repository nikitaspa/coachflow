import React, { useState } from 'react';
import { ViewMode } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustedLogos } from './components/TrustedLogos';
import { FeaturesSection } from './components/FeaturesSection';
import { MobileAppSection } from './components/MobileAppSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { DashboardView } from './components/DashboardView';
import { StudentDashboardView } from './components/StudentDashboardView';
import { SuperAdminDashboardView } from './components/SuperAdminDashboardView';
import { RegistrationView } from './components/RegistrationView';
import { LoginView } from './components/LoginView';
import { DemoModal } from './components/DemoModal';
import { LoginModal } from './components/LoginModal';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('landing');
  const [dashboardTab, setDashboardTab] = useState<
    'overview' | 'churn' | 'schedule' | 'attendance' | 'mobile' | 'ai-chat'
  >('overview');

  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Handle navigation from Navbar or Footer
  const handleSelectView = (view: ViewMode) => {
    if (view === 'dashboard') {
      setViewMode('dashboard');
      return;
    }

    if (view === 'register') {
      setViewMode('register');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view === 'login') {
      setViewMode('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setViewMode('landing');

    // Smooth scroll to section if needed
    setTimeout(() => {
      if (view === 'features') {
        document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
      } else if (view === 'ai-solutions') {
        document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
      } else if (view === 'mobile') {
        document.getElementById('mobile-section')?.scrollIntoView({ behavior: 'smooth' });
      } else if (view === 'pricing') {
        document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' });
      } else if (view === 'testimonials') {
        document.getElementById('testimonials-section')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  // Launch dashboard with specific tab
  const handleLaunchDashboardTab = (
    tab: 'overview' | 'churn' | 'schedule' | 'attendance' | 'mobile' | 'ai-chat'
  ) => {
    setDashboardTab(tab);
    setViewMode('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (viewMode === 'register') {
    return (
      <RegistrationView
        onSuccess={() => handleLaunchDashboardTab('overview')}
        onOpenLogin={() => {
          setViewMode('login');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onBackToLanding={() => {
          setViewMode('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  if (viewMode === 'login') {
    return (
      <LoginView
        onSuccess={() => handleLaunchDashboardTab('overview')}
        onSuccessStudent={() => {
          setViewMode('student-dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSuccessSuperAdmin={() => {
          setViewMode('super-admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenRegister={() => {
          setViewMode('register');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onBackToLanding={() => {
          setViewMode('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  if (viewMode === 'super-admin') {
    return (
      <SuperAdminDashboardView
        onBackToLanding={() => {
          setViewMode('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSwitchToCoachPortal={() => {
          setViewMode('dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSwitchToStudentPortal={() => {
          setViewMode('student-dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  if (viewMode === 'student-dashboard') {
    return (
      <StudentDashboardView
        onBackToLanding={() => {
          setViewMode('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSwitchToCoachPortal={() => {
          setViewMode('dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  if (viewMode === 'dashboard') {
    return (
      <DashboardView
        defaultTab={dashboardTab}
        onBackToLanding={() => {
          setViewMode('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSwitchToStudentPortal={() => {
          setViewMode('student-dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#151c27] flex flex-col font-['Inter'] selection:bg-[#4f46e5]/20 selection:text-[#4f46e5]">
      {/* Header / Navbar */}
      <Navbar
        currentView={viewMode}
        onSelectView={handleSelectView}
        onOpenLogin={() => {
          setViewMode('login');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenDashboard={() => handleLaunchDashboardTab('overview')}
        onOpenSuperAdmin={() => {
          setViewMode('super-admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenRegister={() => {
          setViewMode('register');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Hero Section */}
      <HeroSection
        onGetStarted={() => handleLaunchDashboardTab('overview')}
        onWatchDemo={() => setIsDemoModalOpen(true)}
        onExploreFeature={() => handleLaunchDashboardTab('churn')}
        onOpenRegister={() => {
          setViewMode('register');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Trusted Logos Banner */}
      <TrustedLogos />

      {/* Core Features */}
      <FeaturesSection
        onOpenInsightTab={() => handleLaunchDashboardTab('churn')}
        onOpenScheduleTab={() => handleLaunchDashboardTab('schedule')}
        onOpenAttendanceTab={() => handleLaunchDashboardTab('attendance')}
      />

      {/* Mobile App Section */}
      <MobileAppSection onOpenMobileTab={() => handleLaunchDashboardTab('mobile')} />

      {/* Pricing Section */}
      <PricingSection
        onSelectPlan={() => handleLaunchDashboardTab('overview')}
        onOpenRegister={() => {
          setViewMode('register');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer onSelectView={handleSelectView} />

      {/* Modals */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        onLaunchDashboard={() => handleLaunchDashboardTab('overview')}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={() => handleLaunchDashboardTab('overview')}
        onOpenRegister={() => {
          setViewMode('register');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
