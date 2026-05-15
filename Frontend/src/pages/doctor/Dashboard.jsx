import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts';
import { 
  Users, Calendar, Activity, AlertCircle, 
  ArrowUpRight, Clock, CheckCircle2, MoreVertical,
  ClipboardList
} from 'lucide-react';

const DoctorDashboard = () => {
  // Mock Data
  const monthlyStats = [
    { name: 'Jan', patients: 45 },
    { name: 'Feb', patients: 52 },
    { name: 'Mar', patients: 48 },
    { name: 'Apr', patients: 70 },
    { name: 'May', patients: 61 },
    { name: 'Jun', patients: 85 },
  ];

  const symptomData = [
    { name: 'Chest Pain', value: 40, color: '#6B3FA0' },
    { name: 'Fever', value: 30, color: '#9B6FD6' },
    { name: 'Checkup', value: 20, color: '#F4845F' },
    { name: 'Others', value: 10, color: '#64748B' },
  ];

  const appointments = [
    { id: 1, patient: 'John Doe', time: '10:30 AM', type: 'Consultation', status: 'In Queue' },
    { id: 2, patient: 'Alice Smith', time: '11:15 AM', type: 'Follow-up', status: 'Waiting' },
    { id: 3, patient: 'Robert Brown', time: '12:00 PM', type: 'Teleconsult', status: 'Confirmed' },
  ];

  const alerts = [
    { id: 1, patient: 'Linda Wilson', issue: 'Missed 3 recovery check-ins', severity: 'high' },
    { id: 2, patient: 'Mark Thompson', issue: 'New symptom logged: Dizziness', severity: 'medium' },
  ];

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Doctor's Dashboard</h1>
            <p className="text-text-muted">Good morning, Dr. Sarah. You have 8 appointments today.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            <Calendar className="w-5 h-5" />
            View Schedule
          </button>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Appointments & Alerts */}
          <div className="lg:col-span-8 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Total Consultations', val: '1,284', icon: <Users />, color: 'text-primary' },
                { label: 'Follow-up Rate', val: '78%', icon: <Activity />, color: 'text-success' },
                { label: 'Avg. Rating', val: '4.9/5', icon: <CheckCircle2 />, color: 'text-accent' },
              ].map((s, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-gray-50 ${s.color}`}>
                    {s.icon}
                  </div>
                  <div className="text-2xl font-bold text-text-primary">{s.val}</div>
                  <div className="text-sm text-text-muted">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Today's Appointments */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                <h3 className="text-xl font-bold text-text-primary">Today's Appointments</h3>
                <button className="text-primary font-bold text-sm hover:underline">Full List</button>
              </div>
              <div className="p-4 md:p-8">
                <div className="space-y-4">
                  {appointments.map((appt) => (
                    <div key={appt.id} className="p-5 rounded-2xl bg-background border border-gray-50 flex items-center justify-between">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-bold text-text-primary">{appt.patient}</p>
                          <div className="flex items-center gap-2 text-xs text-text-muted">
                            <Clock className="w-3 h-3" />
                            {appt.time} • {appt.type}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="px-3 py-1 bg-white rounded-lg text-[10px] font-bold text-primary border border-primary/10 uppercase tracking-wider">
                          {appt.status}
                        </span>
                        <button className="p-2 text-text-muted hover:text-primary transition-colors">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Analytics: Patients per Month */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-text-primary mb-8">Patient Analytics</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyStats}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748B', fontSize: 12}}
                      dy={10}
                    />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                    <Tooltip 
                      cursor={{fill: '#F8FAFB'}}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="patients" fill="#6B3FA0" radius={[6, 6, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Right Column: Alerts & Distribution */}
          <div className="lg:col-span-4 space-y-8">
            {/* Recovery Alerts */}
            <div className="bg-rose-500 rounded-[2.5rem] p-8 text-white shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <AlertCircle className="w-6 h-6" />
                <h3 className="text-xl font-bold">Action Needed</h3>
              </div>
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className="bg-white/10 p-4 rounded-2xl border border-white/10">
                    <p className="font-bold mb-1">{alert.patient}</p>
                    <p className="text-sm opacity-80 mb-3">{alert.issue}</p>
                    <button className="w-full py-2 bg-white text-rose-500 font-bold rounded-xl text-xs hover:bg-gray-50 transition-all">
                      Check Patient Status
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Distribution Pie Chart */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-text-primary mb-8">Patient Distribution</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={symptomData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {symptomData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3 mt-6">
                {symptomData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}} />
                      <span className="text-sm text-text-muted">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold text-text-primary">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Requests */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-text-primary mb-6">Record Requests</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-background rounded-2xl">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-text-primary">Alice Smith</p>
                    <p className="text-[10px] text-text-muted uppercase">Health Vault Access</p>
                  </div>
                  <button className="text-primary font-bold text-xs">Approve</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
