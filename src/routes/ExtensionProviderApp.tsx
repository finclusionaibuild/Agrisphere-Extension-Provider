import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@agrisphere/common';
import { useOnboarding } from '@agrisphere/common';
import DashboardLayout from '@agrisphere/common';
import ExtensionProviderDashboard from '../pages/ExtensionProviderDashboard';
import KYCDashboard from '@agrisphere/common';
import FUPOversight from '../pages/FUPOversight';
import FieldMonitoring from '../pages/FieldMonitoring';
import QualityControl from '../pages/QualityControl';
import Analytics from '../pages/Analytics';
import Wallet from '../pages/Wallet';
import ProfileSettings from '../pages/ProfileSettings';
import ReferralsRewards from '../pages/ReferralsRewards';
import Chat from '../pages/Chat';
import Ratings from '../pages/Ratings';
import Notifications from '../pages/Notifications';
import Security from '../pages/Security';
import Transactions from '../pages/Transactions';

const OnboardingProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const { isOnboardingComplete } = useOnboarding();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

export const ExtensionProviderRoutes = () => {
  const { user } = useAuth();

  if (user?.role !== 'extension_provider') {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <Routes>
      <Route path="/dashboard" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <ExtensionProviderDashboard />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/kyc" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <KYCDashboard />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/fup-oversight" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <FUPOversight />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/field-monitoring" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <FieldMonitoring />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/quality-control" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <QualityControl />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/analytics" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <Analytics />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/wallet" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <Wallet />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/profile-settings" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <ProfileSettings />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/referrals-rewards" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <ReferralsRewards />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/chat" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <Chat />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/ratings" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <Ratings />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/notifications" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <Notifications />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/security" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <Security />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="/transactions" element={
        <OnboardingProtectedRoute>
          <DashboardLayout>
            <Transactions />
          </DashboardLayout>
        </OnboardingProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default ExtensionProviderRoutes;

