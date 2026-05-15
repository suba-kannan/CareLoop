import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Lock } from 'lucide-react';

const GatedLinkModal = ({ isOpen, onClose }) => {
  const { openAuthModal } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-md w-full p-10 transform transition-all animate-in zoom-in-95 duration-300">
        <div className="text-center">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-[2rem] flex items-center justify-center mx-auto mb-8">
            <Lock className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-extrabold text-text-primary mb-3">Access Gated</h2>
          <p className="text-text-muted mb-10 leading-relaxed">
            Please log in or create an account to access this feature and start your health journey.
          </p>
          <div className="flex flex-col gap-4">
            <button
              onClick={() => {
                openAuthModal('login');
                onClose();
              }}
              className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all transform hover:-translate-y-0.5"
            >
              Log In
            </button>
            <button
              onClick={() => {
                openAuthModal('register');
                onClose();
              }}
              className="w-full border-2 border-gray-100 text-text-primary font-bold py-4 rounded-2xl hover:border-primary transition-all"
            >
              Create Account
            </button>
            <button
              onClick={onClose}
              className="mt-4 text-text-muted hover:text-text-primary transition-colors text-sm font-bold uppercase tracking-widest"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GatedLinkModal;
