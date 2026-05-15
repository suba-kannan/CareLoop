import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line 
} from 'recharts';
import { 
  Users, UserCheck, ShieldAlert, Activity, 
  Search, Filter, Check, X, 
  MoreVertical, Flag, ShieldCheck, FileText
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const systemStats = [
    { name: 'Mon', appointments: 120, users: 450, reports: 300 },
    { name: 'Tue', appointments: 150, users: 480, reports: 320 },
    { name: 'Wed', appointments: 110, users: 510, reports: 280 },
    { name: 'Thu', appointments: 180, users: 540, reports: 400 },
    { name: 'Fri', appointments: 160, users: 580, reports: 380 },
    { name: 'Sat', appointments: 90, users: 600, reports: 200 },
    { name: 'Sun', appointments: 70, users: 620, reports: 150 },
  ];

  const pendingDoctors = [
    { id: 1, name: 'Dr. Alan Harper', specialty: 'Neurologist', docs: 'Verified', date: 'Oct 22, 2025' },
    { id: 2, name: 'Dr. Julia Roberts', specialty: 'Pediatrician', docs: 'Pending Review', date: 'Oct 23, 2025' },
  ];

  const users = [
    { id: 1, name: 'John Doe', role: 'patient', status: 'Active', joined: 'Oct 01, 2025' },
    { id: 2, name: 'Dr. Sarah Smith', role: 'doctor', status: 'Active', joined: 'Sep 15, 2025' },
    { id: 3, name: 'Bad Actor', role: 'patient', status: 'Suspended', joined: 'Oct 20, 2025' },
  ];

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center gap-3">
              Admin Panel
              <ShieldCheck className="w-8 h-8 text-primary" />
            </h1>
            <p className="text-text-muted text-sm font-bold uppercase tracking-wider">System-wide monitoring and user management.</p>
          </div>
          <div className="flex gap-2 p-1 bg-white rounded-2xl border border-gray-100 shadow-sm">
            {['overview', 'doctors', 'users'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-xl text-xs font-bold capitalize transition-all ${activeTab === tab ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-muted hover:text-text-primary'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Users', val: '12,482', icon: <Users />, color: 'text-primary' },
                { label: 'Doctor Approvals', val: '24', icon: <UserCheck />, color: 'text-success' },
                { label: 'Active Sessions', val: '842', icon: <Activity />, color: 'text-accent' },
                { label: 'Security Flags', val: '03', icon: <ShieldAlert />, color: 'text-rose-500' },
              ].map((s, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 bg-gray-50 ${s.color}`}>
                    {s.icon}
                  </div>
                  <div className="text-3xl font-black text-text-primary">{s.val}</div>
                  <div className="text-xs font-bold text-text-muted uppercase tracking-widest mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* System Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold text-text-primary mb-8">System Activity</h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={systemStats}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12, fontWeight: 'bold'}} dy={10} />
                      <YAxis hide />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                      <Line type="monotone" dataKey="appointments" stroke="#6B3FA0" strokeWidth={4} dot={false} />
                      <Line type="monotone" dataKey="reports" stroke="#F4845F" strokeWidth={4} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex gap-6 mt-8 justify-center">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-muted">
                    <div className="w-3 h-3 rounded-full bg-primary" /> Appointments
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-muted">
                    <div className="w-3 h-3 rounded-full bg-accent" /> Reports
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold text-text-primary mb-8">User Growth</h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={systemStats}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12, fontWeight: 'bold'}} dy={10} />
                      <YAxis hide />
                      <Tooltip cursor={{fill: '#F8FAFB'}} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                      <Bar dataKey="users" fill="#6B3FA0" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'doctors' && (
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center">
              <h3 className="text-xl font-bold text-text-primary">Pending Doctor Approvals</h3>
              <span className="px-4 py-1 bg-amber-50 text-amber-600 text-[10px] font-black rounded-full border border-amber-100 uppercase tracking-widest">
                {pendingDoctors.length} PENDING
              </span>
            </div>
            <div className="p-8">
              <div className="space-y-4">
                {pendingDoctors.map((doc) => (
                  <div key={doc.id} className="p-6 rounded-[2rem] bg-background border border-gray-50 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                        <Users className="w-8 h-8" />
                      </div>
                      <div>
                        <p className="font-bold text-text-primary text-xl">{doc.name}</p>
                        <p className="text-primary font-black text-[10px] uppercase tracking-widest">{doc.specialty}</p>
                        <p className="text-[10px] text-text-muted font-bold uppercase mt-2">Applied: {doc.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="px-6 py-3 bg-white text-text-muted font-bold rounded-xl text-xs hover:text-primary transition-all flex items-center gap-2 border border-gray-100 shadow-sm">
                        <FileText className="w-4 h-4" /> View Docs
                      </button>
                      <div className="flex gap-2">
                        <button className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                          <X className="w-6 h-6" />
                        </button>
                        <button className="w-12 h-12 bg-success/10 text-success rounded-xl flex items-center justify-center hover:bg-success hover:text-white transition-all shadow-sm">
                          <Check className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
            <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
              <h3 className="text-xl font-bold text-text-primary">User Management</h3>
              <div className="flex gap-4 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                  <input type="text" placeholder="Search by name or email..." className="w-full pl-12 pr-4 py-3 bg-background rounded-xl border-none text-sm outline-none font-bold" />
                </div>
                <button className="p-3 bg-background text-text-muted rounded-xl hover:text-primary transition-all">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50 border-b border-gray-100">
                  <tr>
                    <th className="px-8 py-5 text-left text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">User</th>
                    <th className="px-8 py-5 text-left text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Role</th>
                    <th className="px-8 py-5 text-left text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Joined</th>
                    <th className="px-8 py-5 text-left text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Status</th>
                    <th className="px-8 py-5 text-right text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black text-lg">
                            {user.name[0]}
                          </div>
                          <span className="font-bold text-text-primary">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black border uppercase tracking-widest ${user.role === 'doctor' ? 'bg-secondary/5 text-secondary border-secondary/10' : 'bg-primary/5 text-primary border-primary/10'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-sm font-bold text-text-muted">{user.joined}</td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-success shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]'}`} />
                          <span className="text-sm font-bold text-text-primary">{user.status}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2.5 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all" title="Flag User">
                            <Flag className="w-4 h-4" />
                          </button>
                          <button className="p-2.5 bg-gray-50 text-text-muted rounded-xl hover:text-primary transition-all">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
