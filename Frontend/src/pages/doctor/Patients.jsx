import React, { useState } from 'react';
import { 
  Search, Filter, User, Calendar, 
  Tag, Clock, ChevronRight, MoreVertical,
  History, FileText, Download, Share2
} from 'lucide-react';

const Patients = () => {
  const [selectedPatient, setSelectedPatient] = useState(null);

  const patients = [
    {
      id: 1,
      name: 'John Doe',
      lastVisit: 'Oct 10, 2025',
      condition: 'Hypertension',
      status: 'Active',
      image: 'https://i.pravatar.cc/150?u=john',
      history: [
        { date: 'Oct 10, 2025', type: 'Consultation', note: 'Initial diagnosis, started meds.' },
        { date: 'Sep 15, 2025', type: 'Lab Report', note: 'Blood work completed.' },
      ],
    },
    {
      id: 2,
      name: 'Alice Smith',
      lastVisit: 'Oct 12, 2025',
      condition: 'Post-Surgery Recovery',
      status: 'Follow-up Needed',
      image: 'https://i.pravatar.cc/150?u=alice',
      history: [
        { date: 'Oct 12, 2025', type: 'Consultation', note: 'Wound healing well.' },
      ],
    },
    {
      id: 3,
      name: 'Mark Thompson',
      lastVisit: 'Aug 24, 2025',
      condition: 'Type 2 Diabetes',
      status: 'Recovered',
      image: 'https://i.pravatar.cc/150?u=mark',
      history: [
        { date: 'Aug 24, 2025', type: 'Checkup', note: 'Sugar levels stable.' },
      ],
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Active': return 'bg-primary/10 text-primary border-primary/10';
      case 'Recovered': return 'bg-success/10 text-success border-success/10';
      case 'Follow-up Needed': return 'bg-warning/10 text-warning border-warning/10';
      default: return 'bg-gray-50 text-text-muted';
    }
  };

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Left: Patient List */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-text-primary">Patient Directory</h2>
                <div className="flex gap-2">
                  <button className="p-3 bg-background rounded-xl text-text-muted hover:text-primary transition-all">
                    <Filter className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20">
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {patients.map((patient) => (
                  <button
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className={`w-full p-5 rounded-[2rem] border-2 transition-all flex items-center justify-between group ${selectedPatient?.id === patient.id ? 'bg-primary border-primary text-white shadow-xl scale-[1.02]' : 'bg-white border-transparent hover:bg-gray-50'}`}
                  >
                    <div className="flex items-center gap-4">
                      <img src={patient.image} alt={patient.name} className="w-14 h-14 rounded-2xl object-cover" />
                      <div className="text-left">
                        <p className="font-bold text-lg">{patient.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${selectedPatient?.id === patient.id ? 'bg-white/20 text-white border-transparent' : getStatusStyle(patient.status)}`}>
                            {patient.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 transition-transform ${selectedPatient?.id === patient.id ? 'text-white' : 'text-gray-300 group-hover:translate-x-1'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Detailed View */}
          <div className="lg:col-span-7">
            {selectedPatient ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                {/* Profile Header */}
                <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8">
                    <button className="p-3 text-text-muted hover:text-primary transition-all">
                      <MoreVertical className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                    <img src={selectedPatient.image} alt={selectedPatient.name} className="w-32 h-32 rounded-[2rem] object-cover border-4 border-gray-50 shadow-xl" />
                    <div className="text-center md:text-left flex-1">
                      <h3 className="text-3xl font-extrabold text-text-primary mb-2">{selectedPatient.name}</h3>
                      <p className="text-primary font-bold mb-6 flex items-center justify-center md:justify-start gap-2">
                        <Tag className="w-4 h-4" />
                        {selectedPatient.condition}
                      </p>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-background rounded-2xl border border-gray-50">
                          <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">Last Visit</p>
                          <p className="text-sm font-bold text-text-primary">{selectedPatient.lastVisit}</p>
                        </div>
                        <div className="p-4 bg-background rounded-2xl border border-gray-50">
                          <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">Status</p>
                          <p className="text-sm font-bold text-text-primary">{selectedPatient.status}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-center mb-10">
                    <h3 className="text-xl font-bold text-text-primary flex items-center gap-3">
                      Health Timeline
                      <History className="w-5 h-5 text-text-muted" />
                    </h3>
                    <button className="text-primary font-bold text-sm hover:underline">Full History</button>
                  </div>
                  
                  <div className="space-y-8 relative">
                    <div className="absolute left-6 top-0 bottom-0 w-1 bg-gray-50" />
                    {selectedPatient.history.map((item, idx) => (
                      <div key={idx} className="flex gap-8 relative">
                        <div className="w-12 h-12 rounded-2xl bg-white border-4 border-gray-50 shadow-sm flex items-center justify-center shrink-0 z-10">
                          {item.type === 'Consultation' ? <User className="w-5 h-5 text-primary" /> : <FileText className="w-5 h-5 text-secondary" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-bold text-primary mb-1 uppercase tracking-widest">{item.date}</p>
                          <h4 className="font-bold text-text-primary mb-2">{item.type}</h4>
                          <p className="text-sm text-text-muted leading-relaxed mb-4">{item.note}</p>
                          <div className="flex gap-2">
                            <button className="flex items-center gap-2 px-3 py-1.5 bg-background rounded-lg text-[10px] font-bold text-text-muted hover:text-primary transition-all">
                              <Download className="w-3 h-3" />
                              Reports
                            </button>
                            <button className="flex items-center gap-2 px-3 py-1.5 bg-background rounded-lg text-[10px] font-bold text-text-muted hover:text-primary transition-all">
                              <Share2 className="w-3 h-3" />
                              Share
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-4">
                  <button className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                    Schedule Follow-up
                  </button>
                  <button className="flex-1 py-4 bg-white border-2 border-primary text-primary font-bold rounded-2xl hover:bg-primary/5 transition-all">
                    Update Condition
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center bg-white rounded-[3rem] border-2 border-dashed border-gray-100 py-32 text-center">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8">
                  <Users className="w-12 h-12 text-gray-200" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-2">Patient Details</h3>
                <p className="text-text-muted max-w-sm mx-auto">Select a patient from the directory to view their complete medical history, shared records, and timeline.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Patients;
