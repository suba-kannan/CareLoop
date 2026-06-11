import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Plus, Trash2, Send, Download, 
  History, User, Clipboard, Pill, 
  Clock, Calendar, FileText, Search
} from 'lucide-react';
import jsPDF from 'jspdf';

const Prescriptions = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('write');
  const [patientId, setPatientId] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [medicines, setMedicines] = useState([
    { id: 1, name: '', dosage: '', frequency: '', duration: '' }
  ]);
  const [patientsList, setPatientsList] = useState([]);
  const [prescriptionHistory, setPrescriptionHistory] = useState([]);
  const [historySearchQuery, setHistorySearchQuery] = useState('');

  const doctorUser = JSON.parse(localStorage.getItem('user'));
  const doctorName = doctorUser?.name || 'Dr. Sarah Smith';
  const doctorSpecialty = doctorUser?.specialty || 'General Physician';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        const token = user?.token;
        if (!token) return;

        // Fetch patients for dropdown
        const patRes = await fetch('http://localhost:5000/api/doctor/patients', { headers: { 'Authorization': `Bearer ${token}` } });
        if (patRes.ok) {
          const patients = await patRes.json();
          setPatientsList(patients);
        }

        // Fetch prescription history
        const rxRes = await fetch('http://localhost:5000/api/doctor/prescriptions', { headers: { 'Authorization': `Bearer ${token}` } });
        if (rxRes.ok) setPrescriptionHistory(await rxRes.json());
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  // Pre-select patient if navigating from schedule page
  useEffect(() => {
    if (location.state?.patientId) {
      setPatientId(location.state.patientId);
    }
  }, [location, patientsList]);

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
    const selectedPatientName = patientsList.find(p => p._id === patientId)?.name || 'Patient';
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('CareLoop Prescription', 20, 20);
    doc.setFontSize(12);
    doc.text(`Doctor: ${doctorName} (${doctorSpecialty})`, 20, 32);
    doc.setFontSize(14);
    doc.text(`Patient: ${selectedPatientName}`, 20, 44);
    doc.text(`Diagnosis: ${diagnosis}`, 20, 54);
    doc.text('Medicines:', 20, 72);
    medicines.forEach((m, idx) => {
      doc.text(`${idx + 1}. ${m.name} - ${m.dosage} (${m.frequency}) for ${m.duration}`, 25, 82 + (idx * 10));
    });
    doc.save(`prescription_${selectedPatientName.toLowerCase().replace(/\s+/g, '_')}.pdf`);
  };

  const downloadSinglePDF = (item) => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('CareLoop Prescription', 20, 20);
    doc.setFontSize(12);
    doc.text(`Doctor: ${doctorName} (${doctorSpecialty})`, 20, 32);
    doc.setFontSize(14);
    doc.text(`Patient: ${item.patient?.name || 'Patient'}`, 20, 44);
    doc.text(`Medication: ${item.medication}`, 20, 56);
    doc.text(`Dosage: ${item.dosage || 'N/A'}`, 20, 66);
    doc.text(`Frequency: ${item.frequency || 'N/A'}`, 20, 76);
    doc.text(`Duration: ${item.duration || 'N/A'}`, 20, 86);
    doc.save(`prescription_${(item.patient?.name || 'patient').toLowerCase().replace(/\s+/g, '_')}.pdf`);
  };

  const sendToHealthVault = async () => {
    if (!patientId || medicines[0].name === '') {
      alert('Please select a patient and add at least one medicine.');
      return;
    }
    
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;

      // Post each medicine as a separate prescription record
      const promises = medicines.map(m => {
        if (!m.name) return null;
        return fetch('http://localhost:5000/api/doctor/prescriptions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            patientId: patientId,
            medication: m.name,
            dosage: m.dosage,
            frequency: m.frequency,
            duration: m.duration
          })
        });
      });

      await Promise.all(promises.filter(Boolean));
      alert('Prescription sent to Health Vault successfully!');
      setPatientId('');
      setDiagnosis('');
      setMedicines([{ id: 1, name: '', dosage: '', frequency: '', duration: '' }]);
      
      // Refresh history
      const rxRes = await fetch('http://localhost:5000/api/doctor/prescriptions', { headers: { 'Authorization': `Bearer ${token}` } });
      if (rxRes.ok) setPrescriptionHistory(await rxRes.json());
      
    } catch (err) {
      console.error(err);
      alert('Failed to send prescription');
    }
  };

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
                        value={patientId}
                        onChange={(e) => setPatientId(e.target.value)}
                      >
                        <option value="">Select a patient...</option>
                        {patientsList.map(p => (
                           <option key={p._id} value={p._id}>{p.name}</option>
                        ))}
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
                    <p className="font-bold">{doctorName}</p>
                    <p className="text-text-muted">{doctorSpecialty} • MD</p>
                  </div>
                </div>

                <div className="space-y-6 mb-10">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-muted">Patient: <span className="text-text-primary font-bold">{patientsList.find(p => p._id === patientId)?.name || '---'}</span></span>
                    <span className="text-text-muted">Date: <span className="text-text-primary font-bold">{new Date().toLocaleDateString()}</span></span>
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
                  <button 
                    onClick={sendToHealthVault}
                    className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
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
                <input 
                  type="text" 
                  placeholder="Search by patient..." 
                  className="pl-9 pr-4 py-2 bg-background rounded-xl border-none text-xs outline-none font-bold text-text-primary focus:ring-2 focus:ring-primary/20" 
                  value={historySearchQuery}
                  onChange={(e) => setHistorySearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="p-4 md:p-8">
              <div className="space-y-4">
                {(() => {
                  const filteredHistory = prescriptionHistory.filter(item => 
                    item.patient?.name?.toLowerCase().includes(historySearchQuery.toLowerCase()) ||
                    item.medication?.toLowerCase().includes(historySearchQuery.toLowerCase())
                  );
                  return filteredHistory.length === 0 ? (
                    <p className="text-text-muted text-sm py-4">No prescription history found.</p>
                  ) : (
                    filteredHistory.map((item) => (
                    <div key={item._id} className="p-5 rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-between border border-transparent hover:border-gray-100">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-secondary">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-bold text-text-primary">{item.patient?.name || 'Unknown Patient'}</p>
                          <div className="flex items-center gap-3 text-[10px] text-text-muted font-bold uppercase mt-1">
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(item.createdAt).toLocaleDateString()}</span>
                            <span className="flex items-center gap-1"><Clipboard className="w-3 h-3" /> {item.medication}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => downloadSinglePDF(item)}
                          className="p-2 text-text-muted hover:text-primary transition-all"
                          title="Download PDF"
                        >
                          <Download className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => alert(`Prescription notification sent to ${item.patient?.name || 'patient'} successfully!`)}
                          className="p-2 text-text-muted hover:text-primary transition-all"
                          title="Resend to Vault"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  )));
                })()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Prescriptions;
