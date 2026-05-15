import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell 
} from 'recharts';
import { 
  Calendar, FileText, Activity, Heart, 
  Plus, Upload, Smile, ArrowRight, AlertCircle
} from 'lucide-react';

const Dashboard = () => {
  // Mock Data
  const healthStats = [
    { name: 'Mon', mood: 3, recovery: 70 },
    { name: 'Tue', mood: 4, recovery: 75 },
    { name: 'Wed', mood: 2, recovery: 65 },
    { name: 'Thu', mood: 5, recovery: 90 },
    { name: 'Fri', mood: 4, recovery: 85 },
    { name: 'Sat', mood: 4, recovery: 95 },
    { name: 'Sun', mood: 5, recovery: 100 },
  ];

  const upcomingAppointments = [
    { id: 1, doctor: 'Dr. Sarah Smith', specialty: 'Cardiologist', date: 'Oct 24, 2025', time: '10:30 AM', status: 'Confirmed' },
    { id: 2, doctor: 'Dr. James Wilson', specialty: 'Dermatologist', date: 'Oct 28, 2025', time: '02:00 PM', status: 'Pending' },
  ];

  const quickActions = [
    { icon: <Calendar className="w-6 h-6" />, label: 'Book Appointment', color: 'bg-primary' },
    { icon: <Upload className="w-6 h-6" />, label: 'Upload Report', color: 'bg-secondary' },
    { icon: <Smile className="w-6 h-6" />, label: 'Log Mood', color: 'bg-accent' },
    { icon: <Activity className="w-6 h-6" />, label: 'Check Recovery', color: 'bg-success' },
  ];

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Welcome back, John!</h1>
            <p className="text-text-muted">Here's your health overview for today.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl font-semibold text-text-primary hover:bg-gray-50 transition-all">
              <Calendar className="w-4 h-4" />
              Calendar
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <Plus className="w-4 h-4" />
              New Goal
            </button>
          </div>
        </div>

        {/* Alert Strip */}
        <div className="mb-10 animate-in slide-in-from-top-4 duration-500">
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-rose-900 font-bold">Family Alert</p>
                <p className="text-rose-700 text-sm">Your mother hasn't logged her recovery check-in for today.</p>
              </div>
            </div>
            <button className="text-rose-600 font-bold text-sm hover:underline">Remind Her</button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Health Score Cards */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Appointments Attended', val: '92%', color: 'text-primary', icon: <Calendar /> },
                { label: 'Recovery Adherence', val: '85%', color: 'text-success', icon: <Activity /> },
                { label: 'Avg Mood Score', val: '4.2', color: 'text-accent', icon: <Smile /> },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-gray-50 ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-text-primary">{stat.val}</div>
                  <div className="text-sm text-text-muted">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Charts Section */}
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-text-primary">Health Trends</h3>
                <select className="bg-background border-none rounded-lg text-sm font-semibold p-2 outline-none">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={healthStats}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748B', fontSize: 12}}
                      dy={10}
                    />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="recovery" 
                      stroke="#6B3FA0" 
                      strokeWidth={4} 
                      dot={{ r: 4, fill: '#6B3FA0' }} 
                      activeDot={{ r: 6 }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="mood" 
                      stroke="#F4845F" 
                      strokeWidth={4} 
                      dot={{ r: 4, fill: '#F4845F' }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-8 mt-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-sm text-text-muted">Recovery %</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-sm text-text-muted">Mood Level</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              {quickActions.map((action, idx) => (
                <button 
                  key={idx} 
                  className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl border border-gray-100 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all group"
                >
                  <div className={`w-12 h-12 ${action.color} text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    {action.icon}
                  </div>
                  <span className="text-sm font-bold text-text-primary text-center leading-tight">{action.label}</span>
                </button>
              ))}
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-text-primary">Upcoming</h3>
                <Link to="/patient/appointments" className="text-primary font-bold text-sm hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {upcomingAppointments.map((appt) => (
                  <div key={appt.id} className="p-4 rounded-2xl bg-background border border-gray-100">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-text-primary">{appt.doctor}</p>
                        <p className="text-xs text-text-muted">{appt.specialty}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${appt.status === 'Confirmed' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                        {appt.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-text-muted">
                        <Calendar className="w-4 h-4" />
                        {appt.date}
                      </div>
                      <div className="text-text-primary font-semibold">{appt.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-4 border-2 border-dashed border-gray-200 rounded-2xl text-text-muted font-bold hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" />
                Book Another
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
