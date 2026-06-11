import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Plus, Search, AlertCircle, CheckCircle2, 
  Activity, Calendar, ChevronRight, Filter,
  Pill, Apple, Dumbbell, MoreVertical, X
} from 'lucide-react';

const RecoveryPlanManager = () => {
  const location = useLocation();
  const [showCreate, setShowCreate] = useState(false);

  const [activePlans, setActivePlans] = useState([]);
  const [patientsList, setPatientsList] = useState([]);
  const [newPlan, setNewPlan] = useState({ patientId: '', title: '', description: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlanForView, setSelectedPlanForView] = useState(null);

  const fetchPlans = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;
      if (!token) return;

      const [plansRes, patRes] = await Promise.all([
        fetch('http://localhost:5000/api/doctor/recovery-plans', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('http://localhost:5000/api/doctor/patients', { headers: { 'Authorization': `Bearer ${token}` } })
      ]);

      if (plansRes.ok) setActivePlans(await plansRes.json());
      if (patRes.ok) setPatientsList(await patRes.json());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  useEffect(() => {
    if (location.state?.patientId) {
      setNewPlan(prev => ({ ...prev, patientId: location.state.patientId }));
      setShowCreate(true);
    }
  }, [location, patientsList]);

  const handleCreatePlan = async () => {
    if (!newPlan.patientId || !newPlan.title) return alert('Please fill required fields.');
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;

      const response = await fetch('http://localhost:5000/api/doctor/recovery-plans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newPlan)
      });

      if (response.ok) {
        alert('Recovery Plan Created!');
        setShowCreate(false);
        setNewPlan({ patientId: '', title: '', description: '' });
        fetchPlans();
      }
    } catch (err) {
      console.error(err);
      alert('Error creating plan');
    }
  };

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
                  <input 
                    type="text" 
                    placeholder="Search patients..." 
                    className="pl-10 pr-4 py-2 bg-background rounded-xl border-none text-sm outline-none w-64 font-bold text-text-primary focus:ring-2 focus:ring-primary/20" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                {(() => {
                  const filteredPlans = activePlans.filter(plan => 
                    plan.patient?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    plan.title?.toLowerCase().includes(searchQuery.toLowerCase())
                  );
                  return filteredPlans.length === 0 ? (
                    <p className="text-text-muted text-sm py-4">No active recovery plans found.</p>
                  ) : (
                    filteredPlans.map((plan) => (
                    <div key={plan._id} className="p-6 rounded-[2rem] border border-gray-50 bg-background hover:border-primary/20 transition-all flex flex-col md:flex-row items-center gap-8 group">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center shrink-0">
                      <Activity className="w-8 h-8 text-primary" />
                    </div>
                    
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
                        <h4 className="font-bold text-text-primary text-lg">{plan.patient?.name || 'Unknown Patient'}</h4>
                        {plan.progress < 50 && (
                          <span className="px-2 py-0.5 bg-rose-500 text-white text-[8px] font-bold rounded-full animate-pulse">
                            LOW COMPLIANCE
                          </span>
                        )}
                      </div>
                      <p className="text-primary font-bold text-xs">{plan.title}</p>
                    </div>

                    <div className="w-full md:w-48">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-text-muted uppercase">Compliance</span>
                        <span className={`text-xs font-bold ${plan.progress > 70 ? 'text-success' : 'text-rose-500'}`}>{plan.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-gray-100">
                        <div 
                          className={`h-full transition-all duration-1000 ${plan.progress > 70 ? 'bg-success' : 'bg-rose-500'}`} 
                          style={{ width: `${plan.progress}%` }} 
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => setSelectedPlanForView(plan)}
                        className="p-3 bg-white text-text-muted hover:text-primary rounded-xl shadow-sm border border-gray-100 transition-all"
                        title="View details"
                      >
                        <Activity className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => setSelectedPlanForView(plan)}
                        className="p-3 bg-white text-text-muted hover:text-primary rounded-xl shadow-sm border border-gray-100 transition-all"
                        title="More info"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  ))
                );
              })()}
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
                    <button 
                      onClick={() => alert('Initiating secure patient chat with Linda Wilson...')}
                      className="mt-3 text-rose-600 font-bold text-[10px] uppercase hover:underline"
                    >
                      Contact Patient
                    </button>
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
                <label className="block text-sm font-bold text-text-primary mb-2 uppercase">Select Patient</label>
                <select 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold"
                  value={newPlan.patientId}
                  onChange={(e) => setNewPlan({...newPlan, patientId: e.target.value})}
                >
                  <option value="">Select...</option>
                  {patientsList.map(p => (
                    <option key={p._id} value={p._id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2 uppercase">Plan Title</label>
                <input 
                  type="text" 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none" 
                  placeholder="e.g. Post-Cardiac Surgery Routine"
                  value={newPlan.title}
                  onChange={(e) => setNewPlan({...newPlan, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2 uppercase">Description & Instructions</label>
                <textarea 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none min-h-[100px]" 
                  placeholder="Enter daily steps, diet rules, etc..."
                  value={newPlan.description}
                  onChange={(e) => setNewPlan({...newPlan, description: e.target.value})}
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setShowCreate(false)} className="flex-1 py-4 bg-gray-50 text-text-muted font-bold rounded-2xl hover:bg-gray-100 transition-all">
                Cancel
              </button>
              <button 
                onClick={handleCreatePlan}
                className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all">
                Save Recovery Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Plan Details Modal */}
      {selectedPlanForView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[3rem] shadow-2xl max-w-lg w-full p-10 relative overflow-hidden">
            <button 
              onClick={() => setSelectedPlanForView(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6 text-text-muted" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-primary w-6 h-6" />
              <div>
                <h2 className="text-2xl font-bold text-text-primary">Plan Details</h2>
                <p className="text-xs text-text-muted font-bold uppercase tracking-wider">Patient Care Directive</p>
              </div>
            </div>

            <div className="space-y-6 mb-8 bg-background p-6 rounded-2xl border border-gray-50">
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-1">Patient Name</span>
                <span className="text-sm font-bold text-text-primary">{selectedPlanForView.patient?.name || 'Unknown Patient'}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-1">Plan Title</span>
                <span className="text-sm font-bold text-primary">{selectedPlanForView.title}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-1">Instructions / Description</span>
                <p className="text-sm text-text-primary whitespace-pre-wrap leading-relaxed bg-white p-4 rounded-xl border border-gray-100">{selectedPlanForView.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-1">Created On</span>
                  <span className="text-xs font-bold text-text-primary">{new Date(selectedPlanForView.createdAt).toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-1">Compliance Rate</span>
                  <span className="text-xs font-bold text-success">{selectedPlanForView.progress}%</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setSelectedPlanForView(null)}
              className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/95 transition-all shadow-lg"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecoveryPlanManager;
