import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await register({ 
        name: `${firstName} ${lastName}`, 
        email, 
        password, 
        role 
      });
      if (data.role === 'doctor') {
        navigate('/doctor/setup');
      } else {
        navigate('/patient/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="bg-white p-10 rounded-[2rem] shadow-2xl border border-gray-100 max-w-md w-full">
        <h2 className="text-3xl font-bold text-text-primary mb-2 text-center">Get Started</h2>
        <p className="text-text-muted text-center mb-6">Create your secure CareLoop account</p>
        
        {error && (
          <div className="p-4 mb-6 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm font-bold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-text-primary mb-2">First Name</label>
              <input 
                type="text" 
                required 
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-primary mb-2">Last Name</label>
              <input 
                type="text" 
                required 
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Email Address</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">I am registering as a:</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole('patient')}
                className={`py-3 rounded-xl border font-bold text-sm transition-all cursor-pointer ${role === 'patient' ? 'bg-primary/10 border-primary text-primary' : 'bg-white border-gray-200 text-text-muted hover:border-primary/50'}`}
              >
                Patient
              </button>
              <button
                type="button"
                onClick={() => setRole('doctor')}
                className={`py-3 rounded-xl border font-bold text-sm transition-all cursor-pointer ${role === 'doctor' ? 'bg-primary/10 border-primary text-primary' : 'bg-white border-gray-200 text-text-muted hover:border-primary/50'}`}
              >
                Doctor / Provider
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 disabled:opacity-50 transition-all shadow-lg shadow-accent/20 cursor-pointer"
          >
            {loading ? 'Registering...' : 'Create Account'}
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
