import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import HowItWorks from './pages/HowItWorks';
import Solutions from './pages/Solutions';
import ProtectedRoute from './components/ProtectedRoute';

// Patient Pages
import PatientDashboard from './pages/patient/Dashboard';
import FindDoctor from './pages/patient/FindDoctor';
import Appointments from './pages/patient/Appointments';
import HealthVault from './pages/patient/HealthVault';
import RecoveryTracker from './pages/patient/RecoveryTracker';
import MindSpace from './pages/patient/MindSpace';
import Notifications from './pages/patient/Notifications';
import PatientProfile from './pages/patient/Profile';

// Doctor Pages
import DoctorDashboard from './pages/doctor/Dashboard';
import DoctorAppointments from './pages/doctor/Appointments';
import PatientDirectory from './pages/doctor/Patients';
import PrescriptionWriter from './pages/doctor/Prescriptions';
import RecoveryPlanManager from './pages/doctor/RecoveryPlans';
import DoctorProfile from './pages/doctor/Profile';
import DoctorSetup from './pages/doctor/Setup';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';

const App = () => {
  const { isAuthModalOpen, authMode, closeAuthModal } = useAuth();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/solutions" element={<Solutions />} />
          
          {/* Patient Routes */}
          <Route path="/patient/dashboard" element={<ProtectedRoute><PatientDashboard /></ProtectedRoute>} />
          <Route path="/patient/find-doctor" element={<ProtectedRoute><FindDoctor /></ProtectedRoute>} />
          <Route path="/patient/appointments" element={<ProtectedRoute><Appointments /></ProtectedRoute>} />
          <Route path="/patient/health-vault" element={<ProtectedRoute><HealthVault /></ProtectedRoute>} />
          <Route path="/patient/recovery" element={<ProtectedRoute><RecoveryTracker /></ProtectedRoute>} />
          <Route path="/patient/mindspace" element={<ProtectedRoute><MindSpace /></ProtectedRoute>} />
          <Route path="/patient/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
          <Route path="/patient/profile" element={<ProtectedRoute><PatientProfile /></ProtectedRoute>} />
          
          {/* Doctor Routes */}
          <Route path="/doctor/setup" element={<ProtectedRoute><DoctorSetup /></ProtectedRoute>} />
          <Route path="/doctor/dashboard" element={<ProtectedRoute><DoctorDashboard /></ProtectedRoute>} />
          <Route path="/doctor/appointments" element={<ProtectedRoute><DoctorAppointments /></ProtectedRoute>} />
          <Route path="/doctor/patients" element={<ProtectedRoute><PatientDirectory /></ProtectedRoute>} />
          <Route path="/doctor/prescriptions" element={<ProtectedRoute><PrescriptionWriter /></ProtectedRoute>} />
          <Route path="/doctor/recovery-plans" element={<ProtectedRoute><RecoveryPlanManager /></ProtectedRoute>} />
          <Route path="/doctor/profile" element={<ProtectedRoute><DoctorProfile /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </main>
      <Footer />
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={closeAuthModal} 
        initialMode={authMode} 
      />
    </div>
  );
};




export default App;