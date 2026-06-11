import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Users, FileText, Upload, Calendar, 
  Search, Shield, CheckCircle2, MoreVertical,
  ChevronDown, Filter, Lock, Pill, Plus, X
} from 'lucide-react';

const HealthVault = () => {
  const { user, updateUser } = useAuth();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isFamilyModalOpen, setIsFamilyModalOpen] = useState(false);
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);
  
  // Forms state
  const [familyForm, setFamilyForm] = useState({ name: '', relation: 'Spouse', email: '' });
  const [doctorsAccess, setDoctorsAccess] = useState([]);
  const [accessLoading, setAccessLoading] = useState(false);
  
  const currentUserName = user?.name || 'Self';

  const fetchPrescriptions = async () => {
    try {
      const token = user?.token;
      if (!token) return;

      const res = await fetch('http://localhost:5000/api/patient/healthvault', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setPrescriptions(await res.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctorsAccess = async () => {
    try {
      setAccessLoading(true);
      const token = user?.token;
      if (!token) return;

      const res = await fetch('http://localhost:5000/api/patient/access', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setDoctorsAccess(await res.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAccessLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const handleAddFamily = async (e) => {
    e.preventDefault();
    if (!familyForm.name || !familyForm.relation) return;

    try {
      const token = user?.token;
      const res = await fetch('http://localhost:5000/api/patient/family', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(familyForm)
      });

      if (res.ok) {
        const updatedUser = await res.json();
        updateUser(updatedUser);
        alert('Family member added successfully!');
        setIsFamilyModalOpen(false);
        setFamilyForm({ name: '', relation: 'Spouse', email: '' });
      } else {
        alert('Failed to add family member');
      }
    } catch (err) {
      console.error(err);
      alert('Error adding family member');
    }
  };

  const handleToggleAccess = async (doctorId) => {
    try {
      const token = user?.token;
      const res = await fetch('http://localhost:5000/api/patient/access/toggle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ doctorId })
      });

      if (res.ok) {
        const data = await res.json();
        updateUser(data.user);
        // Toggle in local list state
        setDoctorsAccess(prev => prev.map(doc => {
          if (doc._id === doctorId) {
            return { ...doc, isGranted: !doc.isGranted };
          }
          return doc;
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredPrescriptions = prescriptions.filter(rx => {
    const query = searchQuery.toLowerCase();
    return (
      rx.medication.toLowerCase().includes(query) ||
      (rx.doctor?.name && rx.doctor.name.toLowerCase().includes(query))
    );
  });

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center gap-3">
              Family Health Vault
              <Shield className="w-6 h-6 text-primary" />
            </h1>
            <p className="text-text-muted">Securely store and manage medical records for your entire family.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Family Member Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest px-2">Family Members</h3>
            <div className="space-y-3">
              <button
                className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 bg-primary border-primary text-white shadow-xl shadow-primary/20 scale-[1.02] transition-all"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center font-bold text-lg">
                  {currentUserName[0]}
                </div>
                <div className="text-left">
                  <p className="font-bold">{currentUserName}</p>
                  <p className="text-xs text-white/70">Self</p>
                </div>
              </button>

              {user?.familyMembers?.map((member) => (
                <div
                  key={member._id}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm transition-all"
                >
                  <div className="w-12 h-12 bg-gray-50 text-primary border border-gray-100 rounded-xl flex items-center justify-center font-bold text-lg">
                    {member.name[0]}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-text-primary">{member.name}</p>
                    <p className="text-xs text-text-muted">{member.relation}</p>
                  </div>
                </div>
              ))}

              <button
                onClick={() => setIsFamilyModalOpen(true)}
                className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl border-2 border-dashed border-gray-200 text-text-muted hover:text-primary hover:border-primary transition-all font-semibold text-sm cursor-pointer mt-4"
              >
                <Plus className="w-4 h-4" />
                Add Family Member
              </button>
            </div>

            <div className="bg-secondary/5 border border-secondary/10 p-6 rounded-[2rem]">
              <div className="flex items-center gap-3 text-secondary mb-4">
                <Lock className="w-5 h-5" />
                <h4 className="font-bold">Privacy Lock</h4>
              </div>
              <p className="text-sm text-secondary/70 leading-relaxed mb-4">You can grant temporary access to specific doctors for your records.</p>
              <button 
                onClick={() => {
                  setIsAccessModalOpen(true);
                  fetchDoctorsAccess();
                }}
                className="w-full py-3 bg-secondary text-white font-bold rounded-xl text-sm shadow-lg shadow-secondary/10 hover:bg-secondary/90 transition-all cursor-pointer"
              >
                Manage Access
              </button>
            </div>
          </div>

          {/* Records Timeline/List */}
          <div className="lg:col-span-9">
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
              {/* Toolbar */}
              <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                  <input 
                    type="text" 
                    placeholder="Search prescriptions by doctor or medicine..."
                    className="w-full pl-11 pr-4 py-3 bg-background rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Records List */}
              <div className="p-4 md:p-8">
                {loading ? (
                  <div className="text-center py-20">Loading prescriptions...</div>
                ) : filteredPrescriptions.length > 0 ? (
                  <div className="space-y-4">
                    {filteredPrescriptions.map((rx) => (
                      <div key={rx._id} className="group p-5 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all flex items-center justify-between">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-success/10 text-success border border-success/20 flex items-center justify-center shrink-0">
                            <Pill className="w-7 h-7" />
                          </div>
                          <div>
                            <h4 className="font-bold text-text-primary mb-1 group-hover:text-primary transition-colors">
                              {rx.medication} - {rx.dosage}
                            </h4>
                            <div className="flex items-center gap-3 text-xs text-text-muted">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(rx.createdAt).toLocaleDateString()}
                              </span>
                              <span>•</span>
                              <span>{rx.frequency}</span>
                              <span>•</span>
                              <span>Duration: {rx.duration}</span>
                              <span>•</span>
                              <span className="font-bold text-primary">Dr. {rx.doctor?.name || 'Assigned Doctor'}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FileText className="w-10 h-10 text-gray-200" />
                    </div>
                    <h4 className="font-bold text-text-primary mb-2">No prescriptions found</h4>
                    <p className="text-text-muted mb-8">All digital prescriptions sent by your CareLoop doctor will appear here instantly.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Add Family Member Modal */}
      {isFamilyModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md p-8 border border-gray-100 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsFamilyModalOpen(false)}
              className="absolute top-6 right-6 p-2 text-text-muted hover:text-text-primary transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-black text-text-primary mb-2">Add Family Member</h3>
            <p className="text-text-muted text-sm mb-6">Link family members to track their health logs.</p>
            
            <form onSubmit={handleAddFamily} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-text-primary mb-2 uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Mary Doe"
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                  value={familyForm.name}
                  onChange={(e) => setFamilyForm({ ...familyForm, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-black text-text-primary mb-2 uppercase tracking-widest">Relationship</label>
                <select 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm"
                  value={familyForm.relation}
                  onChange={(e) => setFamilyForm({ ...familyForm, relation: e.target.value })}
                >
                  <option value="Spouse">Spouse</option>
                  <option value="Mother">Mother</option>
                  <option value="Father">Father</option>
                  <option value="Child">Child</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-text-primary mb-2 uppercase tracking-widest">Email (Optional)</label>
                <input 
                  type="email" 
                  placeholder="e.g. mary@example.com"
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-primary text-sm" 
                  value={familyForm.email}
                  onChange={(e) => setFamilyForm({ ...familyForm, email: e.target.value })}
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsFamilyModalOpen(false)}
                  className="px-6 py-3 bg-gray-50 text-text-muted hover:text-text-primary font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all cursor-pointer"
                >
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage Access Modal */}
      {isAccessModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg p-8 border border-gray-100 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsAccessModalOpen(false)}
              className="absolute top-6 right-6 p-2 text-text-muted hover:text-text-primary transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-black text-text-primary mb-2 flex items-center gap-3">
              <Lock className="w-6 h-6 text-secondary" />
              Privacy Lock Control
            </h3>
            <p className="text-text-muted text-sm mb-6 leading-relaxed">
              Select which doctors are permitted to view your family medical files, recovery logs, and prescriptions. Revoke permissions instantly.
            </p>
            
            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
              {accessLoading ? (
                <div className="text-center py-10 font-bold text-text-muted">Loading doctors directory...</div>
              ) : doctorsAccess.length > 0 ? (
                doctorsAccess.map((doc) => (
                  <div key={doc._id} className="p-4 bg-background rounded-2xl flex items-center justify-between border border-gray-50">
                    <div className="flex items-center gap-4">
                      <img 
                        src={doc.profilePic || "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=100"} 
                        alt={doc.name} 
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div className="text-left">
                        <p className="font-bold text-text-primary text-sm">Dr. {doc.name}</p>
                        <p className="text-[10px] text-primary font-bold">{doc.specialty} • {doc.hospital || 'Hospital'}</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleToggleAccess(doc._id)}
                      className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        doc.isGranted 
                          ? 'bg-success/10 text-success border border-success/20 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100'
                          : 'bg-primary text-white hover:bg-primary/95 shadow-md shadow-primary/10'
                      }`}
                    >
                      {doc.isGranted ? 'Access Granted' : 'Grant Access'}
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 font-bold text-text-muted">No doctors found in directory.</div>
              )}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100 flex justify-end">
              <button 
                onClick={() => setIsAccessModalOpen(false)}
                className="px-6 py-3 bg-secondary text-white font-bold rounded-xl shadow-lg shadow-secondary/15 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthVault;
