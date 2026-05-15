import React, { useState } from 'react';
import { 
  User, Mail, Phone, Globe, 
  Clock, MapPin, Camera, CheckCircle2,
  Video, Home, DollarSign, Save,
  ChevronRight, Star
} from 'lucide-react';

const DoctorProfile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isTeleconsult, setIsTeleconsult] = useState(true);
  const [isHomeVisit, setIsHomeVisit] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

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
                  <img src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200" alt="Dr Sarah" className="w-24 h-24 rounded-[2rem] object-cover border-4 border-gray-50 shadow-xl" />
                  <button className="absolute -bottom-2 -right-2 p-2 bg-primary text-white rounded-xl shadow-lg border-4 border-white">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">Dr. Sarah Smith</h2>
                  <p className="text-primary font-bold">Cardiologist • MD</p>
                </div>
              </div>

              {activeTab === 'profile' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Full Name</label>
                      <input type="text" className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="Sarah Smith" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Specialization</label>
                      <input type="text" className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="Cardiologist" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Short Bio</label>
                    <textarea className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none h-32" defaultValue="Experienced Cardiologist with 10+ years in managing chronic heart conditions..." />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Consultation Fee</label>
                      <div className="relative">
                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                        <input type="text" className="w-full pl-11 p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold" defaultValue="100" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Languages</label>
                      <input type="text" className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="English, Spanish" />
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-gray-50 flex gap-4">
                    <button 
                      onClick={() => setIsTeleconsult(!isTeleconsult)}
                      className={`flex-1 p-4 rounded-2xl border-2 flex items-center justify-center gap-3 font-bold transition-all ${isTeleconsult ? 'bg-primary/5 border-primary text-primary' : 'bg-white border-gray-100 text-text-muted'}`}
                    >
                      <Video className="w-5 h-5" />
                      Teleconsult
                    </button>
                    <button 
                      onClick={() => setIsHomeVisit(!isHomeVisit)}
                      className={`flex-1 p-4 rounded-2xl border-2 flex items-center justify-center gap-3 font-bold transition-all ${isHomeVisit ? 'bg-primary/5 border-primary text-primary' : 'bg-white border-gray-100 text-text-muted'}`}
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
                        <input type="checkbox" className="w-5 h-5 text-primary rounded border-gray-300 focus:ring-primary" defaultChecked={day !== 'Sunday'} />
                        <span className="font-bold text-text-primary w-24">{day}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <input type="time" className="bg-white border-none rounded-lg p-2 text-xs font-bold" defaultValue="09:00" />
                        <span className="text-text-muted">to</span>
                        <input type="time" className="bg-white border-none rounded-lg p-2 text-xs font-bold" defaultValue="17:00" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <button className="w-full mt-10 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                <Save className="w-5 h-5" />
                Save All Changes
              </button>
            </div>
          </div>

          {/* Right: Preview Card */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-text-primary mb-6 uppercase tracking-widest px-2">Public Preview</h3>
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4">
                <div className="bg-success/10 text-success px-2 py-1 rounded text-[8px] font-bold border border-success/20">VERIFIED</div>
              </div>
              <div className="flex flex-col items-center text-center mb-6">
                <img src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200" alt="Dr Sarah" className="w-20 h-20 rounded-[1.5rem] object-cover mb-4 shadow-lg" />
                <h4 className="font-bold text-text-primary text-xl">Dr. Sarah Smith</h4>
                <p className="text-primary font-bold text-sm">Cardiologist</p>
                <div className="flex items-center gap-1 text-amber-500 mt-2">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <span className="text-xs font-bold text-text-primary">4.9 (120 reviews)</span>
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-xs text-text-muted">
                  <Globe className="w-4 h-4 text-primary" />
                  English, Spanish
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted">
                  <MapPin className="w-4 h-4 text-primary" />
                  New York, NY
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted">
                  <DollarSign className="w-4 h-4 text-primary" />
                  $100 / consultation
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

              <button className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 text-sm">
                Book Appointment
              </button>
            </div>
            
            <div className="mt-8 p-6 bg-background rounded-[2rem] border border-gray-100">
              <h4 className="text-xs font-bold text-text-primary uppercase mb-4">Quick Stats</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-muted">Profile Views</span>
                  <span className="font-bold text-text-primary">1,240</span>
                </div>
                <div className="flex justify-between items-center text-sm">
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
