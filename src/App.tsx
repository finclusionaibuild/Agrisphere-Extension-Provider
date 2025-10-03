import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth, OnboardingProvider, CartProvider } from '@agrisphere/common';
import { LandingPage, LoginPage, OnboardingPage, OnboardingModal } from '@agrisphere/common';
import PlatformRoutes from './routes/ExtensionProviderApp';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

const PlatformRouter = () => {
  const { user, isAuthenticated } = useAuth();
  const [showKYCModal, setShowKYCModal] = React.useState(false);

  React.useEffect(() => {
    const handleStartKYC = () => {
      setShowKYCModal(true);
    };

    window.addEventListener('startKYC', handleStartKYC);
    return () => window.removeEventListener('startKYC', handleStartKYC);
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/onboarding" element={
          <ProtectedRoute>
            <OnboardingPage />
          </ProtectedRoute>
        } />

        {isAuthenticated && user?.role === 'extension_provider' && (
          <Route path="/*" element={<PlatformRoutes />} />
        )}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      
      <OnboardingModal 
        isOpen={showKYCModal}
        onClose={() => setShowKYCModal(false)}
      />
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <OnboardingProvider>
        <CartProvider>
          <Router>
            <div className="min-h-screen bg-gray-50">
              <PlatformRouter />
            </div>
          </Router>
        </CartProvider>
      </OnboardingProvider>
    </AuthProvider>
  );
}

export default App;
