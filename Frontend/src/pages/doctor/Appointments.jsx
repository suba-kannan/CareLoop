import React, { useState } from 'react';
import { 
  Calendar, Clock, User, CheckCircle2, 
  XCircle, FileText, Send, Info,
  ChevronRight, Search, Plus, Activity
} from 'lucide-react';

const DoctorAppointments = () => {
  const [selectedAppt, setSelectedAppt] = useState(null);

  const appointments = [
    {
      id: 1,
      patient: 'John Doe',
      age: 32,
      gender: 'Male',
      time: '10:30 AM',
      type: 'Consultation',
      status: 'Waiting',
      symptoms: 'Chest pain, shortness of breath',
      history: 'No major surgeries, family history of hypertension',
    },
    {
      id: 2,
      patient: 'Alice Smith',
      age: 28,
      gender: 'Female',
      time: '11:15 AM',
      type: 'Follow-up',
      status: 'Confirmed',
      symptoms: 'Recovery check after minor injury',
      history: 'Previously treated for ankle sprain',
    },
  ];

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
                  className="w-full pl-11 pr-4 py-3 bg-background rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>

              <div className="space-y-4">
                {appointments.map((appt) => (
                  <button
                    key={appt.id}
                    onClick={() => setSelectedAppt(appt)}
                    className={`w-full p-5 rounded-[1.5rem] border-2 transition-all flex flex-col text-left ${selectedAppt?.id === appt.id ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' : 'bg-white border-transparent hover:border-gray-100'}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${selectedAppt?.id === appt.id ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                        {appt.time}
                      </span>
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${selectedAppt?.id === appt.id ? 'text-white/70' : 'text-text-muted'}`}>
                        {appt.status}
                      </span>
                    </div>
                    <p className="font-bold text-lg mb-1">{appt.patient}</p>
                    <p className={`text-xs ${selectedAppt?.id === appt.id ? 'text-white/70' : 'text-text-muted'}`}>{appt.type}</p>
                  </button>
                ))}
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
                      <h3 className="text-2xl font-bold text-text-primary mb-1">{selectedAppt.patient}</h3>
                      <p className="text-text-muted mb-4">{selectedAppt.age} years • {selectedAppt.gender}</p>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 bg-gray-50 text-text-muted text-xs font-bold rounded-lg border border-gray-100">Patient ID: #CL-{selectedAppt.id}928</span>
                        <span className="px-3 py-1 bg-success/10 text-success text-xs font-bold rounded-lg border border-success/10">Active History</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 md:flex-none px-6 py-3 bg-white border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary/5 transition-all text-sm">
                      View Vault
                    </button>
                    <button className="flex-1 md:flex-none px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all text-sm shadow-lg shadow-primary/20">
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
                      <p className="text-sm text-text-muted leading-relaxed italic">"{selectedAppt.symptoms}"</p>
                    </div>
                    <p className="text-xs font-bold text-text-primary mb-2 uppercase tracking-widest">Previous History</p>
                    <p className="text-sm text-text-muted leading-relaxed">{selectedAppt.history}</p>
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
                    <textarea 
                      placeholder="Type your diagnosis and consultation notes here..."
                      className="flex-1 w-full p-5 rounded-2xl bg-background border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm min-h-[200px]"
                    />
                  </div>
                </div>

                {/* Quick Actions Footer */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex gap-4">
                    <button className="px-6 py-3 bg-secondary text-white font-bold rounded-xl hover:bg-secondary/90 transition-all text-sm flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Write Prescription
                    </button>
                    <button className="px-6 py-3 bg-background text-text-primary font-bold rounded-xl hover:bg-gray-100 transition-all text-sm flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      Create Recovery Plan
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-3 text-text-muted hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all">
                      <XCircle className="w-6 h-6" />
                    </button>
                    <button className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all text-sm flex items-center gap-2 shadow-lg shadow-primary/20">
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
    </div>
  );
};

export default DoctorAppointments;
