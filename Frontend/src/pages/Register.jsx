import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    register({ email: 'test@example.com', name: 'New User', role: 'patient' });
    navigate('/patient/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="bg-white p-10 rounded-[2rem] shadow-2xl border border-gray-100 max-w-md w-full">
        <h2 className="text-3xl font-bold text-text-primary mb-2 text-center">Get Started</h2>
        <p className="text-text-muted text-center mb-10">Create your secure CareLoop account</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-text-primary mb-2">First Name</label>
              <input type="text" required className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-primary mb-2">Last Name</label>
              <input type="text" required className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Email Address</label>
            <input type="email" required className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Password</label>
            <input type="password" required className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
          </div>
          <button type="submit" className="w-full py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/20">
            Create Account
          </button>
        </form>
        <p className="mt-8 text-center text-text-muted">
          Already have an account? <Link to="/login" className="text-primary font-bold">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
