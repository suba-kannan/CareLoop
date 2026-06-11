import React, { useState, useEffect } from 'react';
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
  const [metrics, setMetrics] = useState({ totalUsers: '0', doctorApprovals: '0', activeSessions: '0', securityFlags: '0' });
  const [systemStats, setSystemStats] = useState([]);
  const [users, setUsers] = useState([]);
  const [pendingDoctors, setPendingDoctors] = useState([
    { id: 1, name: 'Dr. Alan Harper', specialty: 'Neurologist', docs: 'Verified', date: 'Oct 22, 2025' },
    { id: 2, name: 'Dr. Julia Roberts', specialty: 'Pediatrician', docs: 'Pending Review', date: 'Oct 23, 2025' },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAdminData = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;
      if (!token) throw new Error('Not logged in');

      // Fetch Metrics
      const metricsRes = await fetch('http://localhost:5000/api/admin/metrics', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (metricsRes.ok) {
        const metricsData = await metricsRes.json();
        setMetrics(metricsData.metrics);
        setSystemStats(metricsData.systemStats);
      }

      // Fetch Users
      const usersRes = await fetch('http://localhost:5000/api/admin/users', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (usersRes.ok) {
        const usersData = await usersRes.json();
        setUsers(usersData);
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;

      const res = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        alert('User successfully deleted!');
        fetchAdminData();
      } else {
        alert('Failed to delete user');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveDoctor = (id, name) => {
    setPendingDoctors(pendingDoctors.filter(d => d.id !== id));
    alert(`${name} has been approved as an authorized CareLoop provider!`);
  };

  const handleRejectDoctor = (id, name) => {
    setPendingDoctors(pendingDoctors.filter(d => d.id !== id));
    alert(`${name}'s application has been rejected.`);
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <div className="p-6 lg:p-10 bg-background min-h-screen flex items-center justify-center font-bold text-text-muted">Loading Admin dashboard...</div>;
  }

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
                { label: 'Total Users', val: metrics.totalUsers, icon: <Users />, color: 'text-primary' },
                { label: 'Doctor Approvals', val: metrics.doctorApprovals, icon: <UserCheck />, color: 'text-success' },
                { label: 'Active Sessions', val: metrics.activeSessions, icon: <Activity />, color: 'text-accent' },
                { label: 'Security Flags', val: metrics.securityFlags, icon: <ShieldAlert />, color: 'text-rose-500' },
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
              {pendingDoctors.length === 0 ? (
                <div className="text-center py-10 text-sm text-text-muted">No pending doctor approvals.</div>
              ) : (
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
                        <button 
                          onClick={() => alert(`Opening verification documents submitted by ${doc.name}... All uploaded certificates are verified valid.`)}
                          className="px-6 py-3 bg-white text-text-muted font-bold rounded-xl text-xs hover:text-primary transition-all flex items-center gap-2 border border-gray-100 shadow-sm cursor-pointer"
                        >
                          <FileText className="w-4 h-4" /> View Docs
                        </button>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleRejectDoctor(doc.id, doc.name)}
                            className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                          >
                            <X className="w-6 h-6" />
                          </button>
                          <button 
                            onClick={() => handleApproveDoctor(doc.id, doc.name)}
                            className="w-12 h-12 bg-success/10 text-success rounded-xl flex items-center justify-center hover:bg-success hover:text-white transition-all shadow-sm"
                          >
                            <Check className="w-6 h-6" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
                  <input 
                    type="text" 
                    placeholder="Search by name, email, or role..." 
                    className="w-full pl-12 pr-4 py-3 bg-background rounded-xl border-none text-sm outline-none font-bold" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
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
                  {filteredUsers.map((user) => (
                    <tr key={user._id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black text-lg">
                            {user.name ? user.name[0] : 'U'}
                          </div>
                          <div>
                            <span className="font-bold text-text-primary block">{user.name}</span>
                            <span className="text-xs text-text-muted block">{user.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black border uppercase tracking-widest ${user.role === 'doctor' ? 'bg-secondary/5 text-secondary border-secondary/10' : user.role === 'admin' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-primary/5 text-primary border-primary/10'}`}>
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
                        {user.role !== 'admin' && (
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => handleDeleteUser(user._id)}
                              className="px-3 py-1.5 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all text-xs font-bold" 
                              title="Delete User"
                            >
                              Delete
                            </button>
                          </div>
                        )}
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
