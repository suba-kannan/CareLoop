import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  User, Mail, Phone, Globe, 
  Camera, Save, Clipboard, Award
} from 'lucide-react';

const PatientProfile = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);

  const [fullName, setFullName] = useState(user?.name || '');
  const [contactNumber, setContactNumber] = useState(user?.contactNumber || '');
  const [languages, setLanguages] = useState(user?.languages || 'English');
  const [bio, setBio] = useState(user?.bio || 'No medical bio added yet.');
  const [profilePic, setProfilePic] = useState(user?.profilePic || '');

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      setFullName(user.name || '');
      setContactNumber(user.contactNumber || '');
      setLanguages(user.languages || 'English');
      setBio(user.bio || 'No medical bio added yet.');
      setProfilePic(user.profilePic || '');
    }
  }, [user]);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('photo', file);

    try {
      const token = user?.token;

      const response = await fetch('http://localhost:5000/api/patient/profile/photo', {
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
      
      const response = await fetch('http://localhost:5000/api/patient/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: fullName,
          contactNumber,
          bio,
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
      alert('Error updating patient profile.');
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
              { id: 'contact', label: 'Contact Details', icon: <Phone className="w-5 h-5" /> },
              { id: 'bio', label: 'Personal Bio', icon: <Clipboard className="w-5 h-5" /> },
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
                  <img src={profilePic || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"} alt="Patient Avatar" className="w-24 h-24 rounded-[2rem] object-cover border-4 border-gray-50 shadow-xl" />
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
                  <h2 className="text-2xl font-bold text-text-primary">{fullName || 'Patient Profile'}</h2>
                  <p className="text-primary font-bold">CareLoop Member • Patient</p>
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
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Contact Phone Number</label>
                    <input 
                      type="text" 
                      readOnly={!isEditing}
                      className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all ${
                        isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20' : 'bg-transparent pl-0 cursor-default'
                      }`} 
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'bio' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Medical / Personal Bio Summary</label>
                    <textarea 
                      readOnly={!isEditing}
                      className={`w-full p-4 border-none rounded-2xl outline-none font-bold text-text-primary text-sm transition-all resize-none ${
                        isEditing ? 'bg-background focus:ring-2 focus:ring-primary/20 h-40' : 'bg-transparent pl-0 cursor-default h-auto min-h-12'
                      }`} 
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Mention any critical health updates or personal overview details here..."
                    />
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
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm sticky top-10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-black text-text-muted uppercase tracking-widest">Digital Health ID</span>
                <div className="bg-success/10 text-success px-2 py-1 rounded text-[8px] font-bold border border-success/20">ACTIVE</div>
              </div>
              <div className="flex flex-col items-center text-center mb-6">
                <img src={profilePic || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"} alt="Patient Preview" className="w-20 h-20 rounded-[1.5rem] object-cover mb-4 shadow-lg" />
                <h4 className="font-bold text-text-primary text-xl">{fullName || 'Jane Doe'}</h4>
                <p className="text-primary font-bold text-sm">Patient ID Badge</p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-xs text-text-muted font-bold">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="truncate">{user?.email}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted font-bold">
                  <Globe className="w-4 h-4 text-primary" />
                  {languages}
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted font-bold">
                  <Phone className="w-4 h-4 text-primary" />
                  {contactNumber || 'No Phone Registered'}
                </div>
                <div className="flex items-start gap-3 text-xs text-text-muted font-bold">
                  <Award className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="line-clamp-3">{bio}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PatientProfile;
