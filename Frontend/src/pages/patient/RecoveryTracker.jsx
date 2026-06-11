import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  CheckCircle2, Circle, Activity, Droplets, 
  Dumbbell, Pill, AlertTriangle, TrendingUp,
  History, Calendar
} from 'lucide-react';

const RecoveryTracker = () => {
  const [plans, setPlans] = useState([]);
  const [checklist, setChecklist] = useState([]);
  const [moodLog, setMoodLog] = useState('');
  const [recoveryTrend, setRecoveryTrend] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRecoveryData = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;
      const userId = user?.id || user?._id || 'guest';
      if (!token) return;

      // 1. Fetch Recovery Plans
      const plansRes = await fetch('http://localhost:5000/api/patient/recovery-plans', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      let activePlans = [];
      if (plansRes.ok) {
        activePlans = await plansRes.json();
        setPlans(activePlans);
      }

      const todayDateStr = new Date().toDateString();

      // Map description of first plan or all plans into a checklist
      if (activePlans.length > 0) {
        const tasks = activePlans.flatMap((p, pIdx) => {
          const items = p.description ? p.description.split(/,|\n/).map(i => i.trim()).filter(Boolean) : [];
          return items.map((item, idx) => {
            const storageKey = `task-${userId}-${item}-${todayDateStr}`;
            const isDone = localStorage.getItem(storageKey) === 'true';
            return {
              id: `${pIdx}-${idx}`,
              label: item,
              time: 'Daily target',
              done: isDone,
              icon: item.toLowerCase().includes('medicine') || item.toLowerCase().includes('pill') ? <Pill className="w-5 h-5" /> : (item.toLowerCase().includes('exercise') || item.toLowerCase().includes('walk') ? <Dumbbell className="w-5 h-5" /> : <Activity className="w-5 h-5" />)
            };
          });
        });
        setChecklist(tasks);
      } else {
        // Default fallbacks if no recovery plan assigned
        const defaultItems = [
          { label: 'Stay hydrated (8 glasses water)', time: 'Throughout day', icon: <Droplets className="w-5 h-5" /> },
          { label: 'Moderate physical exercise (30 mins walk)', time: 'Daily', icon: <Activity className="w-5 h-5" /> }
        ];
        const tasks = defaultItems.map((item, idx) => {
          const storageKey = `task-${userId}-${item.label}-${todayDateStr}`;
          const isDone = localStorage.getItem(storageKey) === 'true';
          return {
            id: idx + 1,
            label: item.label,
            time: item.time,
            done: isDone,
            icon: item.icon
          };
        });
        setChecklist(tasks);
      }

      // 2. Fetch Wellness Stats
      const dbRes = await fetch('http://localhost:5000/api/patient/dashboard', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (dbRes.ok) {
        const data = await dbRes.json();
        const trend = data.healthStats.map(stat => ({
          day: stat.dayName || new Date(stat.createdAt).toLocaleDateString(undefined, { weekday: 'short' }),
          score: stat.recovery || 75
        }));
        setRecoveryTrend(trend);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecoveryData();

    // Clean up old local storage checklist keys from previous days
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const userId = user?.id || user?._id || 'guest';
      const todayDateStr = new Date().toDateString();
      const prefix = `task-${userId}-`;
      
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix) && !key.endsWith(todayDateStr)) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(key => localStorage.removeItem(key));
    } catch (e) {
      console.error('Local storage cleanup failed:', e);
    }
  }, []);

  const toggleTask = (id) => {
    const todayDateStr = new Date().toDateString();
    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user?.id || user?._id || 'guest';

    setChecklist(prevChecklist => {
      return prevChecklist.map(t => {
        if (t.id === id) {
          const nextDone = !t.done;
          const storageKey = `task-${userId}-${t.label}-${todayDateStr}`;
          localStorage.setItem(storageKey, nextDone ? 'true' : 'false');
          return { ...t, done: nextDone };
        }
        return t;
      });
    });
  };

  const handleSubmitDailyLog = async () => {
    if (!moodLog) {
      alert('Please enter your daily feeling / notes.');
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;

      const res = await fetch('http://localhost:5000/api/patient/mindspace', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          mood: 4, // neutral-good default
          recovery: progress,
          dayName: new Date().toLocaleDateString(undefined, { weekday: 'short' }),
          note: moodLog
        })
      });

      if (res.ok) {
        alert('Daily recovery data successfully logged!');
        setMoodLog('');
        fetchRecoveryData();
      } else {
        alert('Failed to log recovery data');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const progress = checklist.length > 0 
    ? Math.round((checklist.filter(t => t.done).length / checklist.length) * 100)
    : 0;

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Recovery Tracker</h1>
            <p className="text-text-muted">Stay on top of your post-consultation recovery plan.</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-success/10 text-success rounded-xl flex items-center justify-center font-bold text-xl">
              {progress}%
            </div>
            <div>
              <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Today's Progress</p>
              <p className="font-bold text-text-primary">{progress === 100 ? 'Goal Reached!' : 'Keep going!'}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Daily Checklist */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-text-primary">Daily Checklist</h3>
                <span className="text-sm font-bold text-primary">
                  {new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              
              {loading ? (
                <div className="text-center py-10">Loading plans...</div>
              ) : (
                <div className="space-y-4">
                  {checklist.map((task) => (
                    <button
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all group ${task.done ? 'bg-success/5 border-success/20' : 'bg-white border-gray-50 hover:border-primary/20'}`}
                    >
                      <div className="flex items-center gap-4 text-left">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${task.done ? 'bg-success text-white' : 'bg-gray-100 text-text-muted group-hover:bg-primary/10 group-hover:text-primary'}`}>
                          {task.icon}
                        </div>
                        <div>
                          <p className={`font-bold transition-all ${task.done ? 'text-success line-through opacity-70' : 'text-text-primary'}`}>{task.label}</p>
                          <p className="text-xs text-text-muted font-medium">{task.time}</p>
                        </div>
                      </div>
                      {task.done ? (
                        <CheckCircle2 className="w-7 h-7 text-success" />
                      ) : (
                        <Circle className="w-7 h-7 text-gray-200 group-hover:text-primary/30" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Symptom Log */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-text-primary mb-6">Symptom & Wellness Log</h3>
              <textarea 
                placeholder="How are you feeling today? Any concerns to log for your recovery compliance?"
                className="w-full p-5 rounded-2xl bg-background border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all h-32 mb-6"
                value={moodLog}
                onChange={(e) => setMoodLog(e.target.value)}
              />
              <button 
                onClick={handleSubmitDailyLog}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
              >
                Submit Daily Log
              </button>
            </div>
          </div>

          {/* Right: Progress & Stats */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-bold text-text-primary">Recovery Trend</h3>
                  <p className="text-xs text-text-muted font-bold uppercase tracking-widest mt-1">Adherence Score</p>
                </div>
              </div>

              <div className="h-[250px] w-full">
                {recoveryTrend.length === 0 ? (
                  <div className="text-center py-20 text-sm text-text-muted">No trend data yet. Complete check-ins to see details.</div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={recoveryTrend}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis 
                        dataKey="day" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#64748B', fontSize: 12}}
                        dy={10}
                      />
                      <YAxis hide domain={[0, 100]} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#6B3FA0" 
                        strokeWidth={4} 
                        dot={{ r: 6, fill: '#6B3FA0', stroke: '#fff', strokeWidth: 2 }} 
                        activeDot={{ r: 8 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-primary p-6 rounded-3xl text-white">
                <History className="w-8 h-8 opacity-50 mb-4" />
                <div className="text-3xl font-bold mb-1">{recoveryTrend.length || 0}</div>
                <div className="text-xs opacity-70 font-bold uppercase tracking-wider">Total Check-ins</div>
              </div>
              <div className="bg-secondary p-6 rounded-3xl text-white">
                <Calendar className="w-8 h-8 opacity-50 mb-4" />
                <div className="text-3xl font-bold mb-1">0</div>
                <div className="text-xs opacity-70 font-bold uppercase tracking-wider">Missed Logs</div>
              </div>
            </div>

            {/* Doctor's Note */}
            {plans.length > 0 && plans[0].description && (
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <h4 className="font-bold text-text-primary mb-4">Doctor's Plan Directives</h4>
                <p className="text-sm text-text-muted italic leading-relaxed">
                  "{plans[0].description}"
                  <br />
                  <span className="font-bold text-primary not-italic mt-2 block">— Dr. {plans[0].doctor?.name || 'CareLoop Specialist'}</span>
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default RecoveryTracker;
