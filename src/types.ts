export type ViewMode =
  | 'landing'
  | 'features'
  | 'ai-solutions'
  | 'mobile'
  | 'pricing'
  | 'testimonials'
  | 'dashboard'
  | 'register'
  | 'login'
  | 'student-dashboard'
  | 'super-admin';

export interface Student {
  id: string;
  name: string;
  avatar: string;
  program: string;
  attendanceRate: number;
  lastSessionDaysAgo: number;
  engagementScore: number;
  churnRiskScore: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  notes: string;
  nextSession: string;
}

export interface Booking {
  id: string;
  studentName: string;
  time: string;
  date: string;
  type: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
  location: string;
}

export interface AttendanceRecord {
  id: string;
  studentName: string;
  date: string;
  time: string;
  method: 'QR Scan' | 'Facial ID' | 'Manual';
  status: 'Present' | 'Late' | 'Absent';
  sessionNote?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  popular?: boolean;
}
