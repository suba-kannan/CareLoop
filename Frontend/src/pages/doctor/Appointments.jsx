import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, Clock, User, CheckCircle2, 
  XCircle, FileText, Send, Info,
  ChevronRight, Search, Plus, Activity,
  Video, VideoOff, Mic, MicOff, PhoneOff, X
} from 'lucide-react';

const DoctorAppointments = () => {
  const navigate = useNavigate();
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [activeCall, setActiveCall] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isCamOff, setIsCamOff] = useState(false);

  useEffect(() => {
    let timer;
    if (activeCall) {
      setCallTimer(0);
      timer = setInterval(() => {
        setCallTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeCall]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [clinicalNotes, setClinicalNotes] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusStyle = (status, isSelected) => {
    if (isSelected) return 'bg-white/20 text-white border-transparent';
    switch (status) {
      case 'Confirmed':
      case 'Scheduled':
        return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Pending':
        return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Attended':
      case 'Completed':
        return 'bg-success/10 text-success border-success/20';
      case 'Cancelled':
      case 'Missed':
      case 'No-Show':
        return 'bg-rose-50 text-rose-600 border-rose-100';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  useEffect(() => {
    if (selectedAppt) {
      setClinicalNotes(selectedAppt.notes || '');
      setDiagnosis(selectedAppt.diagnosis || '');
    } else {
      setClinicalNotes('');
      setDiagnosis('');
    }
  }, [selectedAppt]);

  const fetchAppointments = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;

      if (!token) throw new Error('No authentication token found');

      const response = await fetch('http://localhost:5000/api/doctor/appointments', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) throw new Error('Failed to fetch appointments');

      const data = await response.json();
      setAppointments(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const completeConsultation = async () => {
    if (!selectedAppt) return;
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;

      const response = await fetch(`http://localhost:5000/api/doctor/appointments/${selectedAppt._id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          status: 'Completed',
          notes: clinicalNotes,
          diagnosis: diagnosis
        })
      });

      if (response.ok) {
        alert('Consultation marked as completed!');
        fetchAppointments(); // Refresh the list
        setSelectedAppt(null); // Close the workspace
      }
    } catch (err) {
      console.error('Error updating appointment:', err);
      alert('Failed to complete consultation');
    }
  };

  if (isLoading) return <div className="p-6 lg:p-10 bg-background min-h-screen flex items-center justify-center font-bold text-text-muted">Loading schedule...</div>;
  if (error) return <div className="p-6 lg:p-10 bg-background min-h-screen flex items-center justify-center font-bold text-rose-500">{error}</div>;

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Left: Schedule List */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-text-primary">Today's Schedule</h2>
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
              </div>

              <div className="relative mb-8">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search patient..."
                  className="w-full pl-11 pr-4 py-3 bg-background rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm font-bold text-text-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="space-y-4">
                {(() => {
                  const filteredAppts = appointments.filter(appt => 
                    appt.patient?.name?.toLowerCase().includes(searchQuery.toLowerCase())
                  );
                  return filteredAppts.length === 0 ? (
                    <p className="text-text-muted text-sm py-4">No appointments found.</p>
                  ) : (
                    filteredAppts.map((appt) => (
                    <button
                      key={appt._id}
                      onClick={() => setSelectedAppt(appt)}
                      className={`w-full p-5 rounded-[1.5rem] border-2 transition-all flex flex-col text-left ${selectedAppt?._id === appt._id ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' : 'bg-white border-transparent hover:border-gray-100'}`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${selectedAppt?._id === appt._id ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                          {appt.time}
                        </span>
                        <span className={`px-2 py-1 rounded text-[10px] font-bold border uppercase tracking-wider ${getStatusStyle(appt.status, selectedAppt?._id === appt._id)}`}>
                          {appt.status}
                        </span>
                      </div>
                      <p className="font-bold text-lg mb-1">{appt.patient?.name || 'Unknown Patient'}</p>
                      <p className={`text-xs ${selectedAppt?._id === appt._id ? 'text-white/70' : 'text-text-muted'}`}>{appt.specialty || 'General'}</p>
                    </button>
                  )));
                })()}
              </div>
            </div>
          </div>

          {/* Right: Consultation Workspace */}
          <div className="lg:col-span-8">
            {selectedAppt ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                {/* Patient Profile Card */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between gap-8">
                  <div className="flex gap-6">
                    <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-[1.5rem] flex items-center justify-center shrink-0">
                      <User className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-text-primary mb-1">{selectedAppt.patient?.name || 'Unknown'}</h3>
                      <p className="text-text-muted mb-4">Adult • Active</p>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 bg-gray-50 text-text-muted text-xs font-bold rounded-lg border border-gray-100">Date: {selectedAppt.date}</span>
                        <span className={`px-3 py-1 text-xs font-bold rounded-lg border ${getStatusStyle(selectedAppt.status, false)}`}>Status: {selectedAppt.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => navigate('/doctor/patients')}
                      className="flex-1 md:flex-none px-6 py-3 bg-white border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary/5 transition-all text-sm"
                    >
                      View Vault
                    </button>
                    <button 
                      onClick={() => setActiveCall(true)}
                      className="flex-1 md:flex-none px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all text-sm shadow-lg shadow-primary/20"
                    >
                      Start Call
                    </button>
                  </div>
                </div>

                {/* Main Workspace */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Pre-visit Symptoms */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                      <Info className="w-5 h-5 text-secondary" />
                      <h4 className="font-bold text-text-primary">Symptom Form</h4>
                    </div>
                    <div className="p-5 bg-background rounded-2xl border border-gray-50 mb-6">
                      <p className="text-sm font-bold text-text-primary mb-2">Patient's Notes:</p>
                      <p className="text-sm text-text-muted leading-relaxed italic">"Patient requested {selectedAppt.specialty} consultation for a routine check-up."</p>
                    </div>
                    <p className="text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Appointment ID</p>
                    <p className="text-sm text-text-muted leading-relaxed">{selectedAppt._id}</p>
                  </div>

                  {/* Consultation Notes */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <h4 className="font-bold text-text-primary">Clinical Notes</h4>
                      </div>
                      <span className="text-[10px] font-bold text-success uppercase tracking-widest flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Auto-saving
                      </span>
                    </div>
                    
                    <div className="space-y-4 flex-1 flex flex-col">
                      <div>
                        <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Diagnosis</label>
                        <input 
                          type="text"
                          placeholder="e.g., Acute Migraine, Stage 1 Hypertension"
                          className="w-full p-4 rounded-2xl bg-background border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm font-bold text-text-primary"
                          value={diagnosis}
                          onChange={(e) => setDiagnosis(e.target.value)}
                        />
                      </div>
                      <div className="flex-1 flex flex-col">
                        <label className="block text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Notes & Recommendation</label>
                        <textarea 
                          placeholder="Type clinical observations and notes..."
                          className="flex-1 w-full p-4 rounded-2xl bg-background border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm min-h-[150px]"
                          value={clinicalNotes}
                          onChange={(e) => setClinicalNotes(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions Footer */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex gap-4">
                    <button 
                      onClick={() => navigate('/doctor/prescriptions', { state: { patientId: selectedAppt.patient?._id } })}
                      className="px-6 py-3 bg-secondary text-white font-bold rounded-xl hover:bg-secondary/90 transition-all text-sm flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Write Prescription
                    </button>
                    <button 
                      onClick={() => navigate('/doctor/recovery-plans', { state: { patientId: selectedAppt.patient?._id } })}
                      className="px-6 py-3 bg-background text-text-primary font-bold rounded-xl hover:bg-gray-100 transition-all text-sm flex items-center gap-2"
                    >
                      <Activity className="w-4 h-4" />
                      Create Recovery Plan
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setSelectedAppt(null)}
                      className="p-3 text-text-muted hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                    >
                      <XCircle className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={completeConsultation}
                      className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all text-sm flex items-center gap-2 shadow-lg shadow-primary/20">
                      <Send className="w-4 h-4" />
                      Complete Consultation
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center bg-white rounded-[3rem] border-2 border-dashed border-gray-100 py-32 text-center">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8">
                  <User className="w-12 h-12 text-gray-200" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-2">Select an Appointment</h3>
                <p className="text-text-muted max-w-sm mx-auto">Click on a patient from your schedule to start the consultation and access clinical tools.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Telehealth Video Call Simulation Modal */}
      {activeCall && selectedAppt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
          <div className="bg-slate-900 rounded-[3rem] shadow-2xl max-w-4xl w-full flex flex-col md:flex-row h-[550px] relative overflow-hidden text-white border border-slate-800 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Main Video Box (Remote Patient Feed) */}
            <div className="flex-1 bg-slate-950 relative flex items-center justify-center">
              {isCamOff ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center font-bold text-3xl text-slate-400">
                    {selectedAppt.patient?.name?.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <span className="text-sm font-semibold text-slate-400">Camera Off</span>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950">
                  <div className="w-28 h-28 rounded-full bg-primary/20 border-4 border-primary/40 flex items-center justify-center font-bold text-4xl text-primary animate-pulse">
                    {selectedAppt.patient?.name?.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <span className="mt-4 font-bold text-lg">{selectedAppt.patient?.name || 'Patient'}</span>
                  <span className="text-xs text-success font-semibold tracking-wider flex items-center gap-1.5 mt-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-success inline-block animate-ping" />
                    CONNECTED (SECURE TELEHEALTH)
                  </span>
                </div>
              )}

              {/* Local Doctor Thumbnail */}
              <div className="absolute bottom-6 right-6 w-32 h-44 bg-slate-800 rounded-2xl border-2 border-white/10 overflow-hidden shadow-2xl flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center font-bold text-lg text-white">
                  DR
                </div>
                <span className="text-[10px] text-white/70 mt-2 font-bold uppercase">You</span>
              </div>

              {/* Call Timer Overlay */}
              <div className="absolute top-6 left-6 px-4 py-2 bg-black/40 backdrop-blur-md rounded-xl text-xs font-black tracking-widest text-white/90">
                {formatTimer(callTimer)}
              </div>
            </div>

            {/* Side Control panel / Notes */}
            <div className="w-full md:w-80 bg-slate-900 border-t md:border-t-0 md:border-l border-slate-800 p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1 text-white">Telehealth Consult</h3>
                <p className="text-xs text-slate-400 mb-8 uppercase font-bold tracking-widest">Active Call Session</p>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider mb-1">Patient</p>
                    <p className="text-sm font-bold text-white">{selectedAppt.patient?.name || 'Unknown'}</p>
                  </div>
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider mb-1">Consultation Mode</p>
                    <p className="text-sm font-bold text-secondary">HD WebRTC Video</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center gap-3">
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-4 rounded-2xl transition-all shadow-md ${isMuted ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
                  title={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                >
                  {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
                <button 
                  onClick={() => setIsCamOff(!isCamOff)}
                  className={`p-4 rounded-2xl transition-all shadow-md ${isCamOff ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
                  title={isCamOff ? 'Turn camera on' : 'Turn camera off'}
                >
                  {isCamOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                </button>
                <button 
                  onClick={() => setActiveCall(false)}
                  className="p-4 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white transition-all shadow-lg shadow-rose-500/20 flex-1 flex justify-center items-center gap-2 font-bold text-sm"
                  title="Hang up consultation"
                >
                  <PhoneOff className="w-5 h-5" />
                  End
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorAppointments;
