import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { Navbar } from '../components/landing/Navbar';
import { HeroSection } from '../components/landing/HeroSection';
import { ProblemSection } from '../components/landing/ProblemSection';
import { WorkflowSection } from '../components/landing/WorkflowSection';
import { StatisticsSection } from '../components/landing/StatisticsSection';
import { DashboardPreviewSection } from '../components/landing/DashboardPreviewSection';
import { TestimonialsSection } from '../components/landing/TestimonialsSection';
import { FaqSection } from '../components/landing/FaqSection';
import { FooterSection } from '../components/landing/FooterSection';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const handleGetAccess = () => {
    navigate(isAuthenticated ? '/app' : '/register');
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <Navbar onGetAccess={handleGetAccess} />
      <main>
        <HeroSection onGetAccess={handleGetAccess} />
        <ProblemSection />
        <WorkflowSection />
        <StatisticsSection />
        <DashboardPreviewSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <FooterSection onGetAccess={handleGetAccess} />
    </div>
  );
};
