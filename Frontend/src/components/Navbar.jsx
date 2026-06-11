import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, ChevronRight, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { isLoggedIn, logout, user, openAuthModal } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleProfileClick = () => {
    if (user?.role === 'doctor') {
      navigate('/doctor/profile');
    } else {
      navigate('/patient/profile');
    }
  };

  const guestLinks = [
    { name: 'Features', path: '/features' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'About', path: '/about' },
  ];

  const patientLinks = [
    { name: 'Dashboard', path: '/patient/dashboard' },
    { name: 'Find Doctor', path: '/patient/find-doctor' },
    { name: 'Appointments', path: '/patient/appointments' },
    { name: 'Health Vault', path: '/patient/health-vault' },
    { name: 'Recovery', path: '/patient/recovery' },
  ];

  const doctorLinks = [
    { name: 'Dashboard', path: '/doctor/dashboard' },
    { name: 'Appointments', path: '/doctor/appointments' },
    { name: 'Patients', path: '/doctor/patients' },
    { name: 'Prescriptions', path: '/doctor/prescriptions' },
    { name: 'Recovery Plans', path: '/doctor/recovery-plans' },
  ];

  const adminLinks = [
    { name: 'Admin Dashboard', path: '/admin/dashboard' },
  ];

  const getActiveLinks = () => {
    if (!isLoggedIn) return guestLinks;
    if (user?.role === 'doctor') return doctorLinks;
    if (user?.role === 'admin') return adminLinks;
    return patientLinks;
  };

  const activeLinks = getActiveLinks();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform shadow-lg shadow-primary/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-dark">
              CareLoop
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 px-6 py-2">
            {activeLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative py-2 text-sm font-bold transition-all group ${
                    isActive ? 'text-primary' : 'text-text-muted hover:text-primary'
                  }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </Link>
              );
            })}
          </div>

          {/* Desktop Auth/Profile */}
          <div className="hidden lg:flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                <div 
                  onClick={handleProfileClick}
                  className="text-right hidden xl:block cursor-pointer hover:text-primary transition-colors"
                >
                  <p className="text-xs font-black text-text-primary uppercase tracking-widest">{user?.name || user?.role}</p>
                  <p className="text-[10px] text-text-muted font-bold truncate max-w-[120px]">{user?.email}</p>
                </div>
                <button 
                  onClick={handleProfileClick}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-primary border border-gray-200 shadow-sm overflow-hidden hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {user?.profilePic ? (
                    <img src={user.profilePic} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </button>
                <button
                  onClick={handleLogout}
                  className="w-10 h-10 flex items-center justify-center text-text-muted hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => openAuthModal('register')}
                  className="px-6 py-2.5 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all text-sm"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-text-muted hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top-4 duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {activeLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 text-text-primary font-bold hover:bg-primary/5 hover:text-primary transition-all"
              >
                {link.name}
                <ChevronRight className="w-4 h-4 opacity-30" />
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-100">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-between p-4 rounded-2xl bg-rose-50 text-rose-500 font-bold hover:bg-rose-500 hover:text-white transition-all"
                >
                  Logout
                  <LogOut className="w-4 h-4" />
                </button>
              ) : (
                  <button
                    onClick={() => { openAuthModal('register'); setIsMenuOpen(false); }}
                    className="w-full py-4 rounded-2xl bg-primary text-white font-bold shadow-lg shadow-primary/20"
                  >
                    Register / Login
                  </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
