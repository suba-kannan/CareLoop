import React, { useState } from 'react';
import { 
  Plus, Search, AlertCircle, CheckCircle2, 
  Activity, Calendar, ChevronRight, Filter,
  Pill, Apple, Dumbbell, MoreVertical
} from 'lucide-react';

const RecoveryPlanManager = () => {
  const [showCreate, setShowCreate] = useState(false);

  const activePlans = [
    {
      id: 1,
      patient: 'John Doe',
      condition: 'Post-Cardiac Surgery',
      compliance: 85,
      missedLogs: 0,
      image: 'https://i.pravatar.cc/150?u=john',
    },
    {
      id: 2,
      patient: 'Linda Wilson',
      condition: 'Knee Replacement',
      compliance: 45,
      missedLogs: 3,
      image: 'https://i.pravatar.cc/150?u=linda',
    },
  ];

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Recovery Plan Manager</h1>
            <p className="text-text-muted">Create and monitor personalized recovery routines for your patients.</p>
          </div>
          <button 
            onClick={() => setShowCreate(true)}
            className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create New Plan
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Plan List */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-text-primary">Active Recovery Plans</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                  <input type="text" placeholder="Search patients..." className="pl-10 pr-4 py-2 bg-background rounded-xl border-none text-sm outline-none w-64" />
                </div>
              </div>

              <div className="space-y-4">
                {activePlans.map((plan) => (
                  <div key={plan.id} className="p-6 rounded-[2rem] border border-gray-50 bg-background hover:border-primary/20 transition-all flex flex-col md:flex-row items-center gap-8 group">
                    <img src={plan.image} alt={plan.patient} className="w-16 h-16 rounded-2xl object-cover" />
                    
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
                        <h4 className="font-bold text-text-primary text-lg">{plan.patient}</h4>
                        {plan.missedLogs >= 2 && (
                          <span className="px-2 py-0.5 bg-rose-500 text-white text-[8px] font-bold rounded-full animate-pulse">
                            LOW COMPLIANCE
                          </span>
                        )}
                      </div>
                      <p className="text-primary font-bold text-xs">{plan.condition}</p>
                    </div>

                    <div className="w-full md:w-48">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-text-muted uppercase">Compliance</span>
                        <span className={`text-xs font-bold ${plan.compliance > 70 ? 'text-success' : 'text-rose-500'}`}>{plan.compliance}%</span>
                      </div>
                      <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-gray-100">
                        <div 
                          className={`h-full transition-all duration-1000 ${plan.compliance > 70 ? 'bg-success' : 'bg-rose-500'}`} 
                          style={{ width: `${plan.compliance}%` }} 
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="p-3 bg-white text-text-muted hover:text-primary rounded-xl shadow-sm border border-gray-100 transition-all">
                        <Activity className="w-5 h-5" />
                      </button>
                      <button className="p-3 bg-white text-text-muted hover:text-primary rounded-xl shadow-sm border border-gray-100 transition-all">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Create Plan / Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-text-primary mb-6">Compliance Alerts</h3>
              <div className="space-y-4">
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-rose-500 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-rose-900">Linda Wilson</p>
                    <p className="text-xs text-rose-700 leading-relaxed">Missed 3 consecutive days of check-ins. Recovery might be at risk.</p>
                    <button className="mt-3 text-rose-600 font-bold text-[10px] uppercase hover:underline">Contact Patient</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary to-secondary p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-lg font-bold mb-4">Plan Components</h4>
                <div className="space-y-4">
                  {[
                    { icon: <Pill className="w-4 h-4" />, label: 'Medications' },
                    { icon: <Apple className="w-4 h-4" />, label: 'Diet Instructions' },
                    { icon: <Dumbbell className="w-4 h-4" />, label: 'Exercise Routine' },
                    { icon: <Calendar className="w-4 h-4" />, label: 'Follow-up Dates' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 opacity-80">
                      <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        {item.icon}
                      </div>
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />
            </div>
          </div>

        </div>
      </div>

      {/* Create Plan Modal (Simplified) */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[3rem] shadow-2xl max-w-2xl w-full p-10 relative overflow-hidden">
            <h2 className="text-3xl font-bold text-text-primary mb-2">New Recovery Plan</h2>
            <p className="text-text-muted mb-8">Define the daily routine for patient discharge.</p>
            
            <div className="space-y-6 mb-10">
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2 uppercase">Patient Name</label>
                <input type="text" className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none" placeholder="e.g. John Doe" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-text-primary mb-2 uppercase">Duration (Days)</label>
                  <input type="number" className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none" placeholder="30" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-text-primary mb-2 uppercase">Follow-up Date</label>
                  <input type="date" className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none" />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setShowCreate(false)} className="flex-1 py-4 bg-gray-50 text-text-muted font-bold rounded-2xl hover:bg-gray-100 transition-all">
                Cancel
              </button>
              <button className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all">
                Save Recovery Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecoveryPlanManager;
