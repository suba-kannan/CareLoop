import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, Mail, Phone, Globe, Camera, Save, X, 
  CheckCircle2, DollarSign, Award, BookOpen, Star
} from 'lucide-react';

const UserProfileModal = ({ isOpen, onClose }) => {
  const { user, updateUser } = useAuth();
  const fileInputRef = useRef(null);

  // Doctor-specific states
  const [specialty, setSpecialty] = useState('');
  const [experience, setExperience] = useState('');
  const [hospital, setHospital] = useState('');
  const [bio, setBio] = useState('');
  const [consultationFee, setConsultationFee] = useState('');
  const [medicalSchool, setMedicalSchool] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [languages, setLanguages] = useState('');

  // Patient-specific states
  const [name, setName] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setSpecialty(user.specialty || '');
      setExperience(user.experience || '');
      setHospital(user.hospital || '');
      setBio(user.bio || '');
      setConsultationFee(user.consultationFee || '');
      setMedicalSchool(user.medicalSchool || '');
      setContactNumber(user.contactNumber || '');
      setLanguages(user.languages || '');
    }
  }, [user, isOpen]);

  if (!isOpen || !user) return null;

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('photo', file);

    try {
      const endpoint = user.role === 'doctor' 
        ? 'http://localhost:5000/api/doctor/profile/photo' 
        : 'http://localhost:5000/api/patient/profile/photo';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`
        },
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        updateUser({ profilePic: data.profilePic });
        alert('Profile photo updated successfully!');
      } else {
        const errData = await response.json();
        alert(errData.message || 'Failed to upload photo.');
      }
    } catch (err) {
      console.error(err);
      alert('Error uploading profile photo.');
    }
  };

  const handleSave = async () => {
    try {
      const endpoint = user.role === 'doctor' 
        ? 'http://localhost:5000/api/doctor/profile' 
        : 'http://localhost:5000/api/patient/profile';

      const bodyData = user.role === 'doctor' 
        ? {
            specialty,
            experience: Number(experience),
            hospital,
            bio,
            consultationFee: Number(consultationFee),
            medicalSchool,
            contactNumber,
            languages
          }
        : {
            name,
            contactNumber,
            bio,
            languages
          };

      const response = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(bodyData)
      });

      if (response.ok) {
        const data = await response.json();
        updateUser(data);
        alert('Profile saved successfully!');
        onClose();
      } else {
        const errData = await response.json();
        alert(errData.message || 'Failed to save profile.');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving profile changes.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-[3rem] shadow-2xl max-w-2xl w-full p-10 relative overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-6 h-6 text-text-muted" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-4 mb-8 shrink-0">
          <div className="relative">
            <img 
              src={user.profilePic || "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200"} 
              alt={user.name} 
              className="w-20 h-20 rounded-[1.5rem] object-cover border-4 border-gray-50 shadow-md" 
            />
            <button 
              onClick={() => fileInputRef.current.click()}
              className="absolute -bottom-2 -right-2 p-1.5 bg-primary text-white rounded-lg shadow-md border-2 border-white hover:scale-105 transition-all cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handlePhotoUpload} 
              accept="image/*" 
              className="hidden" 
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-text-primary">{user.name}</h2>
            <p className="text-xs text-primary font-bold uppercase tracking-wider">{user.role} profile settings</p>
          </div>
        </div>

        {/* Form Fields (Scrollable) */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-6 my-4">
          
          {user.role === 'patient' ? (
            <>
              <div>
                <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Bio / Health Summary</label>
                <textarea 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm h-28" 
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="E.g. Daily jogger, looking to manage blood pressure..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Contact Number</label>
                  <input 
                    type="tel" 
                    className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="Enter phone number"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Preferred Languages</label>
                  <input 
                    type="text" 
                    className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                    value={languages}
                    onChange={(e) => setLanguages(e.target.value)}
                    placeholder="E.g. English, Spanish"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Specialization</label>
                  <input 
                    type="text" 
                    className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    placeholder="E.g. Cardiologist"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Hospital Affiliation</label>
                  <input 
                    type="text" 
                    className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    placeholder="E.g. City General Hospital"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Professional Bio</label>
                <textarea 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm h-28" 
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Brief summary of your clinical background..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Years of Experience</label>
                  <input 
                    type="number" 
                    className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="E.g. 10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Consultation Fee ($)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                    <input 
                      type="number" 
                      className="w-full pl-11 p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                      value={consultationFee}
                      onChange={(e) => setConsultationFee(e.target.value)}
                      placeholder="E.g. 100"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Medical School</label>
                  <input 
                    type="text" 
                    className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                    value={medicalSchool}
                    onChange={(e) => setMedicalSchool(e.target.value)}
                    placeholder="E.g. Harvard Medical School"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Languages</label>
                  <input 
                    type="text" 
                    className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                    value={languages}
                    onChange={(e) => setLanguages(e.target.value)}
                    placeholder="E.g. English, French"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Contact Number</label>
                <input 
                  type="tel" 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="E.g. +1 555 123 4567"
                />
              </div>
            </>
          )}

        </div>

        {/* Modal Actions */}
        <div className="pt-6 border-t border-gray-100 flex gap-4 shrink-0">
          <button 
            onClick={onClose} 
            className="flex-1 py-4 bg-gray-50 text-text-muted font-bold rounded-2xl hover:bg-gray-100 transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/95 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            Save Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default UserProfileModal;
