import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ email, name: 'John Doe', role: 'patient' });
    navigate('/patient/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="bg-white p-10 rounded-[2rem] shadow-2xl border border-gray-100 max-w-md w-full">
        <h2 className="text-3xl font-bold text-text-primary mb-2 text-center">Welcome Back</h2>
        <p className="text-text-muted text-center mb-10">Log in to your CareLoop account</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Password</label>
            <input 
              type="password" 
              required
              className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            Sign In
          </button>
        </form>
        <p className="mt-8 text-center text-text-muted">
          Don't have an account? <Link to="/register" className="text-primary font-bold">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
