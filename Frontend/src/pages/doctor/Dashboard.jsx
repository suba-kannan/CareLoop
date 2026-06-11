import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts';
import { 
  Users, Calendar, Activity, AlertCircle, 
  ArrowUpRight, Clock, CheckCircle2, MoreVertical,
  ClipboardList
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [monthlyStats, setMonthlyStats] = useState([]);
  const [symptomData, setSymptomData] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [recentPatients, setRecentPatients] = useState([]);
  const [metrics, setMetrics] = useState({ totalPatients: 0, appointmentsToday: 0, pendingReviews: 0, activeAlerts: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Confirmed':
      case 'Scheduled':
        return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Pending':
        return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Attended':
      case 'Completed':
        return 'bg-success/10 text-success border-success/20';
      case 'Cancelled':
      case 'Missed':
      case 'No-Show':
        return 'bg-rose-50 text-rose-600 border-rose-100';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = user?.token;

        if (!token) throw new Error('No authentication token found');

        const response = await fetch('http://localhost:5000/api/doctor/dashboard', {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error('Failed to fetch dashboard data');

        const data = await response.json();
        setMonthlyStats(data.monthlyStats || []);
        setSymptomData(data.symptomData || []);
        setAppointments(data.upcomingAppointments || []);
        setRecentPatients(data.recentPatients || []);
        if (data.metrics) setMetrics(data.metrics);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Use recentPatients to mock alerts for UI
  const alerts = recentPatients.slice(0, 2).map((p, i) => ({
    id: p._id,
    patient: p.name,
    issue: i === 0 ? 'Missed 3 recovery check-ins' : 'New symptom logged: Dizziness',
    severity: i === 0 ? 'high' : 'medium'
  }));

  if (isLoading) return <div className="p-6 lg:p-10 bg-background min-h-screen flex items-center justify-center font-bold text-text-muted">Loading dashboard...</div>;
  if (error) return <div className="p-6 lg:p-10 bg-background min-h-screen flex items-center justify-center font-bold text-rose-500">{error}</div>;

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Doctor's Dashboard</h1>
            <p className="text-text-muted">Good morning, Dr. {user?.name.split(' ')[1] || user?.name}. You have {metrics.appointmentsToday} appointments today.</p>
          </div>
          <button 
            onClick={() => navigate('/doctor/appointments')}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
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
                { label: 'Total Patients', val: metrics.totalPatients, icon: <Users />, color: 'text-primary' },
                { label: 'Pending Reviews', val: metrics.pendingReviews, icon: <Activity />, color: 'text-success' },
                { label: 'Active Alerts', val: metrics.activeAlerts, icon: <AlertCircle />, color: 'text-accent' },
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
                <button 
                  onClick={() => navigate('/doctor/appointments')}
                  className="text-primary font-bold text-sm hover:underline"
                >
                  Full List
                </button>
              </div>
              <div className="p-4 md:p-8">
                <div className="space-y-4">
                  {appointments.length === 0 ? (
                    <p className="text-text-muted text-sm py-4">No appointments found.</p>
                  ) : (
                    appointments.map((appt) => (
                    <div key={appt._id} className="p-5 rounded-2xl bg-background border border-gray-50 flex items-center justify-between">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-bold text-text-primary">{appt.patient?.name || 'Unknown Patient'}</p>
                          <div className="flex items-center gap-2 text-xs text-text-muted">
                            <Clock className="w-3 h-3" />
                            {appt.date} • {appt.time} • {appt.specialty}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-bold border uppercase tracking-wider ${getStatusStyle(appt.status)}`}>
                          {appt.status}
                        </span>
                        <button 
                          onClick={() => navigate('/doctor/appointments')}
                          className="p-2 text-text-muted hover:text-primary transition-colors"
                        >
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  )))}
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
                    <button 
                      onClick={() => navigate('/doctor/patients')}
                      className="w-full py-2 bg-white text-rose-500 font-bold rounded-xl text-xs hover:bg-gray-50 transition-all"
                    >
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
                    <p className="text-sm font-bold text-text-primary">{recentPatients[0]?.name || 'Emma Thompson'}</p>
                    <p className="text-[10px] text-text-muted uppercase">Health Vault Access</p>
                  </div>
                  <button 
                    onClick={() => alert('Access request approved successfully!')}
                    className="text-primary font-bold text-xs"
                  >
                    Approve
                  </button>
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
