import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell 
} from 'recharts';
import { 
  Calendar, FileText, Activity, Heart, 
  Plus, Upload, Smile, ArrowRight, AlertCircle, Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [healthStats, setHealthStats] = useState([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [metrics, setMetrics] = useState({ avgMoodScore: 0, recoveryAdherence: 0, appointmentsAttended: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFamilyAlert, setShowFamilyAlert] = useState(true);

  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem(`goals-${user?.id || user?._id || 'guest'}`);
      return saved ? JSON.parse(saved) : [
        { id: 1, text: 'Drink 8 glasses of water daily', done: false },
        { id: 2, text: 'Complete daily checklist', done: false }
      ];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(`goals-${user?.id || user?._id || 'guest'}`, JSON.stringify(goals));
  }, [goals, user]);

  const handleAddNewGoal = () => {
    const newGoalText = prompt('Enter a new health or recovery goal:');
    if (!newGoalText) return;
    const newGoal = {
      id: Date.now(),
      text: newGoalText,
      done: false
    };
    setGoals(prev => [...prev, newGoal]);
  };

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

        if (!token) {
          throw new Error('No authentication token found');
        }

        const response = await fetch('http://localhost:5000/api/patient/dashboard', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data');
        }

        const data = await response.json();
        setHealthStats(data.healthStats || []);
        setUpcomingAppointments(data.upcomingAppointments || []);
        if (data.metrics) {
          setMetrics(data.metrics);
        }
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return <div className="p-6 lg:p-10 bg-background min-h-screen flex items-center justify-center font-bold text-text-muted">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-6 lg:p-10 bg-background min-h-screen flex items-center justify-center font-bold text-rose-500">{error}</div>;
  }

  const quickActions = [
    { icon: <Calendar className="w-6 h-6" />, label: 'Book Appointment', color: 'bg-primary', path: '/patient/find-doctor' },
    { icon: <Upload className="w-6 h-6" />, label: 'Upload Report', color: 'bg-secondary', path: '/patient/health-vault' },
    { icon: <Smile className="w-6 h-6" />, label: 'Log Mood', color: 'bg-accent', path: '/patient/mindspace' },
    { icon: <Activity className="w-6 h-6" />, label: 'Check Recovery', color: 'bg-success', path: '/patient/recovery' },
  ];

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Welcome back, {user?.name.split(' ')[0] || user?.name || 'Patient'}!</h1>
            <p className="text-text-muted">Here's your health overview for today.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => navigate('/patient/appointments')}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl font-semibold text-text-primary hover:bg-gray-50 transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Calendar
            </button>
            <button 
              onClick={handleAddNewGoal}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              New Goal
            </button>
          </div>
        </div>

        {/* Alert Strip */}
        {showFamilyAlert && user?.familyMembers && user.familyMembers.length > 0 && (
          <div className="mb-10 animate-in slide-in-from-top-4 duration-500">
            <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-rose-900 font-bold">Family Alert</p>
                  <p className="text-rose-700 text-sm">
                    Your {user.familyMembers[0].relation.toLowerCase()} ({user.familyMembers[0].name}) hasn't logged their recovery check-in for today.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => {
                  alert(`Reminded ${user.familyMembers[0].name} to complete their check-in!`);
                  setShowFamilyAlert(false);
                }}
                className="text-rose-600 font-bold text-sm hover:underline cursor-pointer"
              >
                Remind them
              </button>
            </div>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Health Score Cards */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Appointments Attended', val: `${metrics.appointmentsAttended}%`, color: 'text-primary', icon: <Calendar /> },
                { label: 'Recovery Adherence', val: `${metrics.recoveryAdherence}%`, color: 'text-success', icon: <Activity /> },
                { label: 'Avg Mood Score', val: metrics.avgMoodScore, color: 'text-accent', icon: <Smile /> },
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
                      dataKey="dayName" 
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
                <Link 
                  key={idx} 
                  to={action.path}
                  className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl border border-gray-100 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all group"
                >
                  <div className={`w-12 h-12 ${action.color} text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    {action.icon}
                  </div>
                  <span className="text-sm font-bold text-text-primary text-center leading-tight">{action.label}</span>
                </Link>
              ))}
            </div>

            {/* Personal Goals Card */}
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-text-primary">Personal Goals</h3>
                <span className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">
                  {goals.filter(g => g.done).length}/{goals.length}
                </span>
              </div>
              <div className="space-y-3">
                {goals.length === 0 ? (
                  <p className="text-text-muted text-sm text-center py-4">No custom goals set yet.</p>
                ) : (
                  goals.map(goal => (
                    <button
                      key={goal.id}
                      onClick={() => {
                        setGoals(prev => prev.map(g => g.id === goal.id ? { ...g, done: !g.done } : g));
                      }}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left ${goal.done ? 'bg-success/5 border-success/10 text-success opacity-85' : 'bg-background border-transparent text-text-primary hover:border-gray-200'}`}
                    >
                      <span className={`text-sm font-semibold ${goal.done ? 'line-through' : ''}`}>{goal.text}</span>
                      <span className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${goal.done ? 'border-success bg-success text-white' : 'border-gray-300'}`}>
                        {goal.done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-text-primary">Upcoming</h3>
                <Link to="/patient/appointments" className="text-primary font-bold text-sm hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {upcomingAppointments.length === 0 ? (
                  <p className="text-text-muted text-sm text-center py-4">No upcoming appointments.</p>
                ) : (
                  upcomingAppointments.map((appt, i) => (
                    <div key={appt._id || i} className="p-4 rounded-2xl bg-background border border-gray-100">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-text-primary">{appt.doctor}</p>
                        <p className="text-xs text-text-muted">{appt.specialty}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold border uppercase ${getStatusStyle(appt.status)}`}>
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
                  ))
                )}
              </div>
              <button 
                onClick={() => navigate('/patient/find-doctor')}
                className="w-full mt-6 py-4 border-2 border-dashed border-gray-200 rounded-2xl text-text-muted font-bold hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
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
