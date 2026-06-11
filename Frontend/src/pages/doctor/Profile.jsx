import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  User, Mail, Phone, Globe, 
  Clock, MapPin, Camera, CheckCircle2,
  Video, Home, DollarSign, Save,
  ChevronRight, Star
} from 'lucide-react';

const DoctorProfile = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isTeleconsult, setIsTeleconsult] = useState(true);
  const [isHomeVisit, setIsHomeVisit] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [fullName, setFullName] = useState(user?.name || 'Sarah Smith');
  const [specialty, setSpecialty] = useState(user?.specialty || 'Cardiologist');
  const [bio, setBio] = useState(user?.bio || 'Experienced Cardiologist with 10+ years in managing chronic heart conditions...');
  const [fee, setFee] = useState(user?.consultationFee || '500');
  const [languages, setLanguages] = useState(user?.languages || 'English, Spanish');
  const [education, setEducation] = useState(user?.medicalSchool || 'Harvard Medical School');
  const [experienceYears, setExperienceYears] = useState(user?.experience || '10');
  const [affiliation, setAffiliation] = useState(user?.hospital || 'Massachusetts General Hospital');
  const [contactNumber, setContactNumber] = useState(user?.contactNumber || '');
  const [profilePic, setProfilePic] = useState(user?.profilePic || '');

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      setFullName(user.name || '');
      setSpecialty(user.specialty || '');
      setBio(user.bio || '');
      setFee(user.consultationFee || '');
      setLanguages(user.languages || '');
      setEducation(user.medicalSchool || '');
      setExperienceYears(user.experience || '');
      setAffiliation(user.hospital || '');
      setContactNumber(user.contactNumber || '');
      setProfilePic(user.profilePic || '');
    }
  }, [user]);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('photo', file);

    try {
      const token = user?.token;

      const response = await fetch('http://localhost:5000/api/doctor/profile/photo', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        setProfilePic(data.profilePic);
        updateUser({ profilePic: data.profilePic });
        alert('Profile picture uploaded successfully!');
      } else {
        const errData = await response.json();
        alert(errData.message || 'Failed to upload photo.');
      }
    } catch (e) {
      console.error(e);
      alert('Error uploading profile photo.');
    }
  };

  const handleSaveAllChanges = async () => {
    try {
      const token = user?.token;
      
      const response = await fetch('http://localhost:5000/api/doctor/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          specialty,
          experience: experienceYears,
          hospital: affiliation,
          bio,
          consultationFee: Number(fee),
          medicalSchool: education,
          contactNumber,
          languages
        })
      });

      if (response.ok) {
        const data = await response.json();
        updateUser({
          ...data,
          name: fullName
        });
        setIsEditing(false);
        alert('All profile changes successfully saved and synced to your database record!');
      } else {
        alert('Failed to save profile changes to database.');
      }
    } catch (e) {
      console.error(e);
      alert('Error updating doctor profile.');
    }
  };

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Left: Sidebar Navigation */}
          <div className="lg:col-span-3 space-y-4">
            {[
              { id: 'profile', label: 'Basic Info', icon: <User className="w-5 h-5" /> },
              { id: 'availability', label: 'Availability', icon: <Clock className="w-5 h-5" /> },
              { id: 'experience', label: 'Experience', icon: <Globe className="w-5 h-5" /> },
              { id: 'verification', label: 'Verification', icon: <CheckCircle2 className="w-5 h-5" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 p-5 rounded-2xl font-bold transition-all ${activeTab === tab.id ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'bg-white text-text-muted hover:text-text-primary'}`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Center: Edit Forms */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
              <div className="flex items-center gap-4 mb-10">
                <div className="relative">
                  <img src={profilePic || "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200"} alt="Dr Sarah" className="w-24 h-24 rounded-[2rem] object-cover border-4 border-gray-50 shadow-xl" />
                  <button 
                    onClick={() => fileInputRef.current.click()}
                    className="absolute -bottom-2 -right-2 p-2 bg-primary text-white rounded-xl shadow-lg border-4 border-white cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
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
                  <h2 className="text-2xl font-bold text-text-primary">Dr. {fullName.split(' ')[1] || fullName}</h2>
                  <p className="text-primary font-bold">{specialty} • MD</p>
                </div>
              </div>

              {activeTab === 'profile' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Full Name</label>
                      <input 
                        type="text" 
                        readOnly={!isEditing}
                        className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all ${
                          isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20' : 'bg-transparent pl-0 cursor-default'
                        }`} 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Specialization</label>
                      <input 
                        type="text" 
                        readOnly={!isEditing}
                        className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all ${
                          isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20' : 'bg-transparent pl-0 cursor-default'
                        }`} 
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Short Bio</label>
                    <textarea 
                      readOnly={!isEditing}
                      className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all resize-none ${
                        isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20 h-32' : 'bg-transparent pl-0 cursor-default h-auto min-h-12'
                      }`} 
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Consultation Fee</label>
                      <div className="relative flex items-center">
                        <span className={`font-bold text-text-primary text-sm ${isEditing ? 'absolute left-4 text-text-muted' : 'mr-0.5'}`}>₹</span>
                        <input 
                          type="text" 
                          readOnly={!isEditing}
                          className={`w-full border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all ${
                            isEditing ? 'bg-background p-4 pl-8 focus:ring-2 focus:ring-primary/20' : 'bg-transparent p-0 cursor-default'
                          }`} 
                          value={fee}
                          onChange={(e) => setFee(e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Languages</label>
                      <input 
                        type="text" 
                        readOnly={!isEditing}
                        className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all ${
                          isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20' : 'bg-transparent pl-0 cursor-default'
                        }`} 
                        value={languages}
                        onChange={(e) => setLanguages(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Contact Number</label>
                    <input 
                      type="tel" 
                      readOnly={!isEditing}
                      className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all ${
                        isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20' : 'bg-transparent pl-0 cursor-default'
                      }`} 
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                    />
                  </div>
                  
                  <div className="pt-6 border-t border-gray-50 flex gap-4">
                    <button 
                      disabled={!isEditing}
                      onClick={() => setIsTeleconsult(!isTeleconsult)}
                      className={`flex-1 p-4 rounded-2xl border-2 flex items-center justify-center gap-3 font-bold transition-all ${isTeleconsult ? 'bg-primary/5 border-primary text-primary' : 'bg-white border-gray-100 text-text-muted'} ${!isEditing ? 'opacity-80 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <Video className="w-5 h-5" />
                      Teleconsult
                    </button>
                    <button 
                      disabled={!isEditing}
                      onClick={() => setIsHomeVisit(!isHomeVisit)}
                      className={`flex-1 p-4 rounded-2xl border-2 flex items-center justify-center gap-3 font-bold transition-all ${isHomeVisit ? 'bg-primary/5 border-primary text-primary' : 'bg-white border-gray-100 text-text-muted'} ${!isEditing ? 'opacity-80 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <Home className="w-5 h-5" />
                      Home Visit
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'availability' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {days.map((day) => (
                    <div key={day} className="flex items-center justify-between p-4 bg-background rounded-2xl border border-gray-50">
                      <div className="flex items-center gap-4">
                        <input type="checkbox" className="w-5 h-5 text-primary rounded border-gray-300 focus:ring-primary" defaultChecked={day !== 'Sunday'} disabled={!isEditing} />
                        <span className="font-bold text-text-primary w-24 text-sm">{day}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <input type="time" className="bg-white border-none rounded-lg p-2 text-xs font-bold text-text-primary" defaultValue="09:00" disabled={!isEditing} />
                        <span className="text-text-muted text-xs font-bold">to</span>
                        <input type="time" className="bg-white border-none rounded-lg p-2 text-xs font-bold text-text-primary" defaultValue="17:00" disabled={!isEditing} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Medical School / Education</label>
                    <input 
                      type="text" 
                      readOnly={!isEditing}
                      className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all ${
                        isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20' : 'bg-transparent pl-0 cursor-default'
                      }`} 
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Years of Experience</label>
                    <input 
                      type="number" 
                      readOnly={!isEditing}
                      className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all ${
                        isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20' : 'bg-transparent pl-0 cursor-default'
                      }`} 
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Hospital Affiliations</label>
                    <input 
                      type="text" 
                      readOnly={!isEditing}
                      className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all ${
                        isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20' : 'bg-transparent pl-0 cursor-default'
                      }`} 
                      value={affiliation}
                      onChange={(e) => setAffiliation(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'verification' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="p-6 bg-success/5 border border-success/10 rounded-3xl flex items-center gap-4">
                    <CheckCircle2 className="w-8 h-8 text-success shrink-0" />
                    <div>
                      <p className="font-bold text-success text-sm">Verified Medical Professional</p>
                      <p className="text-xs text-text-muted mt-1">Your credentials, license number, and background check have been fully validated by the CareLoop administration board.</p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Medical License Number</label>
                    <input type="text" className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-mono text-text-primary text-sm font-bold" defaultValue={user?.licenseNumber || 'LIC-829104-NY'} readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">NPI Number</label>
                    <input type="text" className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-mono text-text-primary text-sm font-bold" defaultValue="NPI-19283746" readOnly />
                  </div>
                </div>
              )}

              <div className="mt-10 pt-8 border-t border-gray-50 flex justify-end gap-3">
                {isEditing ? (
                  <>
                    <button 
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-4 bg-gray-50 text-text-muted hover:text-text-primary font-bold rounded-2xl transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleSaveAllChanges}
                      className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/95 hover:-translate-y-0.5 transition-all shadow-lg shadow-primary/20 cursor-pointer"
                    >
                      <Save className="w-5 h-5" />
                      Save Changes
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/95 hover:-translate-y-0.5 transition-all shadow-lg shadow-primary/20 cursor-pointer"
                  >
                    Edit Profile Details
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right: Public Preview Card */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-text-primary mb-6 uppercase tracking-widest px-2">Public Preview</h3>
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4">
                <div className="bg-success/10 text-success px-2 py-1 rounded text-[8px] font-bold border border-success/20">VERIFIED</div>
              </div>
              <div className="flex flex-col items-center text-center mb-6">
                <img src={profilePic || "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200"} alt="Dr Sarah" className="w-20 h-20 rounded-[1.5rem] object-cover mb-4 shadow-lg" />
                <h4 className="font-bold text-text-primary text-xl">Dr. {fullName}</h4>
                <p className="text-primary font-bold text-sm">{specialty}</p>
                <div className="flex items-center gap-1 text-amber-500 mt-2">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <span className="text-xs font-bold text-text-primary">4.9 (120 reviews)</span>
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-xs text-text-muted font-bold">
                  <Globe className="w-4 h-4 text-primary" />
                  {languages}
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted font-bold">
                  <MapPin className="w-4 h-4 text-primary" />
                  New York, NY
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted font-bold">
                  <span className="w-4 text-center font-extrabold text-primary text-sm">₹</span>
                  ₹{fee || '500'} / consultation
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {isTeleconsult && (
                  <span className="px-3 py-1 bg-gray-50 text-text-muted text-[10px] font-bold rounded-full border border-gray-100 flex items-center gap-1">
                    <Video className="w-3 h-3" />
                    Teleconsult
                  </span>
                )}
                {isHomeVisit && (
                  <span className="px-3 py-1 bg-gray-50 text-text-muted text-[10px] font-bold rounded-full border border-gray-100 flex items-center gap-1">
                    <Home className="w-3 h-3" />
                    Home Visit
                  </span>
                )}
              </div>

              <button 
                onClick={() => alert('Booking simulator: Patient would book from their portal.')}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 text-sm hover:bg-primary/90 transition-all"
              >
                Book Appointment
              </button>
            </div>
            
            <div className="mt-8 p-6 bg-background rounded-[2rem] border border-gray-100">
              <h4 className="text-xs font-bold text-text-primary uppercase mb-4">Quick Stats</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-text-muted">Profile Views</span>
                  <span className="font-bold text-text-primary">1,240</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-text-muted">Booking Rate</span>
                  <span className="font-bold text-text-primary">24%</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
