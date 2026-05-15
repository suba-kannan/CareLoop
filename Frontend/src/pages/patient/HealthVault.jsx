import React, { useState } from 'react';
import { 
  Plus, Users, FileText, Upload, Calendar, 
  Search, Shield, CheckCircle2, MoreVertical,
  ChevronDown, Filter, Lock
} from 'lucide-react';

const HealthVault = () => {
  const [selectedMember, setSelectedMember] = useState('John Doe');

  const familyMembers = [
    { id: 1, name: 'John Doe', relation: 'Self', dob: 'May 12, 1990', image: 'https://i.pravatar.cc/150?u=john' },
    { id: 2, name: 'Linda Doe', relation: 'Spouse', dob: 'Aug 24, 1992', image: 'https://i.pravatar.cc/150?u=linda' },
    { id: 3, name: 'Alice Doe', relation: 'Daughter', dob: 'Mar 05, 2018', image: 'https://i.pravatar.cc/150?u=alice' },
  ];

  const records = [
    { id: 1, name: 'Blood Test Report', type: 'Lab Report', date: 'Oct 10, 2025', member: 'John Doe', size: '2.4 MB' },
    { id: 2, name: 'Chest X-Ray', type: 'Scan', date: 'Sep 28, 2025', member: 'John Doe', size: '15.1 MB' },
    { id: 3, name: 'Covid-19 Vaccination Certificate', type: 'Certificate', date: 'Aug 15, 2025', member: 'John Doe', size: '0.8 MB' },
    { id: 4, name: 'Pediatric Checkup', type: 'Prescription', date: 'Oct 12, 2025', member: 'Alice Doe', size: '1.2 MB' },
  ];

  const filteredRecords = records.filter(r => r.member === selectedMember);

  const getRecordTypeStyle = (type) => {
    switch (type) {
      case 'Lab Report': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Scan': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'Prescription': return 'bg-success/10 text-success border-success/20';
      case 'Certificate': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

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
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-100 rounded-xl font-bold text-text-primary hover:border-primary transition-all">
              <Users className="w-5 h-5" />
              Manage Family
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <Upload className="w-5 h-5" />
              Upload Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Family Member Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest px-2">Family Members</h3>
            <div className="space-y-2">
              {familyMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member.name)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${selectedMember === member.name ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' : 'bg-white border-transparent text-text-primary hover:border-gray-200'}`}
                >
                  <img src={member.image} alt={member.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div className="text-left">
                    <p className="font-bold">{member.name}</p>
                    <p className={`text-xs ${selectedMember === member.name ? 'text-white/70' : 'text-text-muted'}`}>{member.relation}</p>
                  </div>
                </button>
              ))}
              <button className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl border-2 border-dashed border-gray-200 text-text-muted font-bold hover:border-primary hover:text-primary transition-all">
                <Plus className="w-5 h-5" />
                Add Member
              </button>
            </div>

            <div className="bg-secondary/5 border border-secondary/10 p-6 rounded-[2rem]">
              <div className="flex items-center gap-3 text-secondary mb-4">
                <Lock className="w-5 h-5" />
                <h4 className="font-bold">Privacy Lock</h4>
              </div>
              <p className="text-sm text-secondary/70 leading-relaxed mb-4">You can grant temporary access to specific doctors for your records.</p>
              <button className="w-full py-3 bg-secondary text-white font-bold rounded-xl text-sm shadow-lg shadow-secondary/10">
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
                    placeholder="Search records by name or type..."
                    className="w-full pl-11 pr-4 py-3 bg-background rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                  />
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-3 bg-background rounded-xl text-sm font-bold text-text-muted hover:text-text-primary transition-all">
                    <Filter className="w-4 h-4" />
                    Filters
                  </button>
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-3 bg-background rounded-xl text-sm font-bold text-text-muted hover:text-text-primary transition-all">
                    <Calendar className="w-4 h-4" />
                    Oct 2025
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Records List */}
              <div className="p-4 md:p-8">
                {filteredRecords.length > 0 ? (
                  <div className="space-y-4">
                    {filteredRecords.map((record) => (
                      <div key={record.id} className="group p-5 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all flex items-center justify-between">
                        <div className="flex items-center gap-5">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${getRecordTypeStyle(record.type)}`}>
                            <FileText className="w-7 h-7" />
                          </div>
                          <div>
                            <h4 className="font-bold text-text-primary mb-1 group-hover:text-primary transition-colors">{record.name}</h4>
                            <div className="flex items-center gap-3 text-xs text-text-muted">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {record.date}
                              </span>
                              <span>•</span>
                              <span>{record.size}</span>
                              <span>•</span>
                              <span className="font-bold text-primary">{record.type}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-3 text-text-muted hover:text-primary hover:bg-white rounded-xl transition-all">
                            <CheckCircle2 className="w-5 h-5" />
                          </button>
                          <button className="p-3 text-text-muted hover:text-primary hover:bg-white rounded-xl transition-all">
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FileText className="w-10 h-10 text-gray-200" />
                    </div>
                    <h4 className="font-bold text-text-primary mb-2">No records found for {selectedMember}</h4>
                    <p className="text-text-muted mb-8">Start by uploading reports or prescriptions.</p>
                    <button className="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg">
                      Upload Now
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HealthVault;
