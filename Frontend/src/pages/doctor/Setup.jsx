import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, Stethoscope, Landmark, Briefcase, DollarSign, Calendar, Globe, BookOpen, Phone } from 'lucide-react';

const DoctorSetup = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [specialty, setSpecialty] = useState('General Physician');
  const [experience, setExperience] = useState('5 years');
  const [availability, setAvailability] = useState('Mon - Fri');
  const [hospital, setHospital] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [bio, setBio] = useState('');
  const [consultationFee, setConsultationFee] = useState(100);
  const [medicalSchool, setMedicalSchool] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [consultationType, setConsultationType] = useState('Both');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = user?.token;
      if (!token) throw new Error('Authorization token is missing. Please log in again.');

      const response = await fetch('http://localhost:5000/api/doctor/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          specialty,
          experience,
          availability,
          hospital,
          licenseNumber,
          bio,
          consultationFee: Number(consultationFee),
          medicalSchool,
          contactNumber,
          consultationType
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Failed to save onboarding details.');
      }

      const updatedDoctor = await response.json();
      
      // Update the user details stored in context / localStorage
      updateUser(updatedDoctor);
      
      alert('Welcome to CareLoop! Your professional doctor profile is successfully active.');
      navigate('/doctor/dashboard');
    } catch (err) {
      setError(err.message || 'An error occurred during profile setup.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex p-4 bg-primary/10 text-primary rounded-3xl mb-4">
            <Stethoscope className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-black text-text-primary tracking-tight">Complete Your CareLoop Profile</h1>
          <p className="text-text-muted mt-2">Let patients know more about your specialties, availability, and background.</p>
        </div>

        {error && (
          <div className="p-4 mb-8 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 text-sm font-bold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Professional details */}
          <div className="bg-white p-8 lg:p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-text-primary flex items-center gap-2 border-b border-gray-50 pb-4">
              <Briefcase className="text-primary w-5 h-5" /> Professional Credentials
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Medical Specialty</label>
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold bg-white text-text-primary"
                >
                  <option value="General Physician">General Physician</option>
                  <option value="Cardiologist">Cardiologist</option>
                  <option value="Neurologist">Neurologist</option>
                  <option value="Pediatrician">Pediatrician</option>
                  <option value="Psychiatrist">Psychiatrist</option>
                  <option value="Dermatologist">Dermatologist</option>
                  <option value="Dentist">Dentist</option>
                  <option value="Gastroenterologist">Gastroenterologist</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Experience (e.g. 8 years)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 10 years"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Medical License ID</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. LIC-9831-29"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Medical School / Education</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Harvard Medical School"
                  value={medicalSchool}
                  onChange={(e) => setMedicalSchool(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Hospital & Consulting setup */}
          <div className="bg-white p-8 lg:p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-text-primary flex items-center gap-2 border-b border-gray-50 pb-4">
              <Landmark className="text-primary w-5 h-5" /> Clinic & Hospital Settings
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Primary Hospital/Clinic Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. City General Hospital"
                  value={hospital}
                  onChange={(e) => setHospital(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Consultation Fee ($ USD)</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={consultationFee}
                  onChange={(e) => setConsultationFee(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Availability Schedule</label>
                <select
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold bg-white text-text-primary"
                >
                  <option value="Mon - Fri">Mon - Fri (Standard Hours)</option>
                  <option value="Weekends Only">Weekends Only</option>
                  <option value="Everyday">Everyday</option>
                  <option value="Tue & Thu">Tue & Thu Only</option>
                  <option value="Morning Slots Only">Morning Slots Only</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Consultation Mode</label>
                <select
                  value={consultationType}
                  onChange={(e) => setConsultationType(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold bg-white text-text-primary"
                >
                  <option value="Both">Both Video Consultation & Clinic Visit</option>
                  <option value="Video">Video consultation only (Telehealth)</option>
                  <option value="Clinic">In-person clinic appointments only</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Bio & Contact Info */}
          <div className="bg-white p-8 lg:p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-text-primary flex items-center gap-2 border-b border-gray-50 pb-4">
              <Phone className="text-primary w-5 h-5" /> Professional Bio & Contact
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Direct Contact Number</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +1 (555) 019-2834"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Short Professional Biography (Bio)</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Describe your medical approach, specialties, history, and practice philosophy..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full p-5 rounded-2xl bg-background border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm font-bold text-text-primary"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-grow py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/95 transition-all cursor-pointer text-center text-lg disabled:opacity-50"
            >
              {loading ? 'Saving Setup details...' : 'Submit Profile & Join Panel'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DoctorSetup;
