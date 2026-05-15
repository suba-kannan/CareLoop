import React, { useState } from 'react';
import { 
  Plus, Trash2, Send, Download, 
  History, User, Clipboard, Pill, 
  Clock, Calendar, FileText, Search
} from 'lucide-react';
import jsPDF from 'jspdf';

const Prescriptions = () => {
  const [activeTab, setActiveTab] = useState('write');
  const [patient, setPatient] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [medicines, setMedicines] = useState([
    { id: 1, name: '', dosage: '', frequency: '', duration: '' }
  ]);

  const addMedicine = () => {
    setMedicines([...medicines, { id: Date.now(), name: '', dosage: '', frequency: '', duration: '' }]);
  };

  const removeMedicine = (id) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  const updateMedicine = (id, field, value) => {
    setMedicines(medicines.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('CareLoop Prescription', 20, 20);
    doc.setFontSize(14);
    doc.text(`Patient: ${patient}`, 20, 40);
    doc.text(`Diagnosis: ${diagnosis}`, 20, 50);
    doc.text('Medicines:', 20, 70);
    medicines.forEach((m, idx) => {
      doc.text(`${idx + 1}. ${m.name} - ${m.dosage} (${m.frequency}) for ${m.duration}`, 25, 80 + (idx * 10));
    });
    doc.save(`prescription_${patient || 'patient'}.pdf`);
  };

  const prescriptionHistory = [
    { id: 1, patient: 'John Doe', date: 'Oct 10, 2025', diagnosis: 'Hypertension', meds: 2 },
    { id: 2, patient: 'Alice Smith', date: 'Oct 12, 2025', diagnosis: 'Wound Healing', meds: 3 },
  ];

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Prescription Writer</h1>
            <p className="text-text-muted">Create and manage digital prescriptions for your patients.</p>
          </div>
          <div className="flex gap-2 p-1 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <button
              onClick={() => setActiveTab('write')}
              className={`px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${activeTab === 'write' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-muted hover:text-text-primary'}`}
            >
              <Plus className="w-4 h-4" />
              New
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${activeTab === 'history' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-muted hover:text-text-primary'}`}
            >
              <History className="w-4 h-4" />
              History
            </button>
          </div>
        </div>

        {activeTab === 'write' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Editor */}
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Select Patient</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                      <select 
                        className="w-full pl-11 pr-4 py-3 bg-background rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none font-bold text-text-primary"
                        value={patient}
                        onChange={(e) => setPatient(e.target.value)}
                      >
                        <option value="">Select a patient...</option>
                        <option value="John Doe">John Doe</option>
                        <option value="Alice Smith">Alice Smith</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase tracking-widest">Diagnosis / Notes</label>
                    <textarea 
                      placeholder="Enter primary diagnosis and clinical notes..."
                      className="w-full p-5 rounded-2xl bg-background border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all h-24 text-sm"
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold text-text-primary flex items-center gap-2">
                    Medicines
                    <Pill className="w-5 h-5 text-primary" />
                  </h3>
                  <button 
                    onClick={addMedicine}
                    className="p-2 bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition-all"
                  >
                    <Plus className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  {medicines.map((m, idx) => (
                    <div key={m.id} className="p-6 bg-background rounded-2xl border border-gray-50 relative group">
                      <button 
                        onClick={() => removeMedicine(m.id)}
                        className="absolute -top-2 -right-2 p-2 bg-white text-rose-500 rounded-xl shadow-lg border border-rose-50 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="col-span-2">
                          <input 
                            placeholder="Medicine Name (e.g. Paracetamol)" 
                            className="w-full bg-white border-none rounded-xl p-3 text-sm font-bold focus:ring-2 focus:ring-primary/20"
                            value={m.name}
                            onChange={(e) => updateMedicine(m.id, 'name', e.target.value)}
                          />
                        </div>
                        <div>
                          <input 
                            placeholder="Dosage (e.g. 500mg)" 
                            className="w-full bg-white border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/20"
                            value={m.dosage}
                            onChange={(e) => updateMedicine(m.id, 'dosage', e.target.value)}
                          />
                        </div>
                        <div>
                          <input 
                            placeholder="Frequency (e.g. 1-0-1)" 
                            className="w-full bg-white border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/20"
                            value={m.frequency}
                            onChange={(e) => updateMedicine(m.id, 'frequency', e.target.value)}
                          />
                        </div>
                      </div>
                      <input 
                        placeholder="Duration (e.g. 5 days)" 
                        className="w-full bg-white border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/20"
                        value={m.duration}
                        onChange={(e) => updateMedicine(m.id, 'duration', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-100 shadow-2xl sticky top-24">
                <div className="flex justify-between items-start mb-8 pb-8 border-b border-gray-100">
                  <div>
                    <h2 className="text-2xl font-bold text-primary">CareLoop</h2>
                    <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest">Health Hub</p>
                  </div>
                  <div className="text-right text-xs">
                    <p className="font-bold">Dr. Sarah Smith</p>
                    <p className="text-text-muted">Cardiologist • MD</p>
                  </div>
                </div>

                <div className="space-y-6 mb-10">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-muted">Patient: <span className="text-text-primary font-bold">{patient || '---'}</span></span>
                    <span className="text-text-muted">Date: <span className="text-text-primary font-bold">Oct 24, 2025</span></span>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-[10px] font-bold text-text-muted uppercase mb-1">Diagnosis</p>
                    <p className="text-sm font-bold text-text-primary">{diagnosis || '---'}</p>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold text-text-muted uppercase">Prescribed Medicines</p>
                    {medicines.map((m, idx) => m.name && (
                      <div key={m.id} className="flex gap-4">
                        <span className="text-primary font-bold">{idx + 1}.</span>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-text-primary">{m.name} {m.dosage}</p>
                          <p className="text-[10px] text-text-muted">{m.frequency} • {m.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button 
                    onClick={downloadPDF}
                    className="w-full py-4 bg-secondary text-white font-bold rounded-2xl shadow-lg shadow-secondary/20 hover:bg-secondary/90 transition-all flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download PDF
                  </button>
                  <button className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                    <Send className="w-5 h-5" />
                    Send to Health Vault
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center">
              <h3 className="text-xl font-bold text-text-primary">Prescription History</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                <input type="text" placeholder="Search by patient..." className="pl-9 pr-4 py-2 bg-background rounded-xl border-none text-xs outline-none" />
              </div>
            </div>
            <div className="p-4 md:p-8">
              <div className="space-y-4">
                {prescriptionHistory.map((item) => (
                  <div key={item.id} className="p-5 rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-between border border-transparent hover:border-gray-100">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-secondary">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-bold text-text-primary">{item.patient}</p>
                        <div className="flex items-center gap-3 text-[10px] text-text-muted font-bold uppercase mt-1">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {item.date}</span>
                          <span className="flex items-center gap-1"><Clipboard className="w-3 h-3" /> {item.diagnosis}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-text-muted hover:text-primary transition-all"><Download className="w-5 h-5" /></button>
                      <button className="p-2 text-text-muted hover:text-primary transition-all"><Send className="w-5 h-5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Prescriptions;
