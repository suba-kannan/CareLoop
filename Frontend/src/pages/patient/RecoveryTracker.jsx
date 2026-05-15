import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  CheckCircle2, Circle, Activity, Droplets, 
  Dumbbell, Pill, AlertTriangle, TrendingUp,
  History, Calendar
} from 'lucide-react';

const RecoveryTracker = () => {
  const [checklist, setChecklist] = useState([
    { id: 1, label: 'Morning Medicine (Atorvastatin)', time: '08:00 AM', done: true, icon: <Pill /> },
    { id: 2, label: '30 min Morning Walk', time: '07:00 AM', done: true, icon: <Dumbbell /> },
    { id: 3, label: 'Water Intake (2L target)', time: 'Throughout day', done: false, icon: <Droplets /> },
    { id: 4, label: 'Evening Medicine (Aspirin)', time: '08:00 PM', done: false, icon: <Pill /> },
  ]);

  const [moodLog, setMoodLog] = useState('');

  const recoveryData = [
    { day: 'Mon', score: 65 },
    { day: 'Tue', score: 70 },
    { day: 'Wed', score: 68 },
    { day: 'Thu', score: 85 },
    { day: 'Fri', score: 82 },
    { day: 'Sat', score: 90 },
    { day: 'Sun', score: 95 },
  ];

  const toggleTask = (id) => {
    setChecklist(checklist.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const progress = Math.round((checklist.filter(t => t.done).length / checklist.length) * 100);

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

        {/* Warning Banner */}
        <div className="mb-10 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-4 animate-bounce-subtle">
          <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <p className="text-rose-900 font-medium">
            <span className="font-bold">Missing Check-ins:</span> You haven't logged your recovery data for 2 consecutive days. Consistent tracking helps your doctor monitor progress.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Daily Checklist */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-text-primary">Daily Checklist</h3>
                <span className="text-sm font-bold text-primary">Oct 24, 2025</span>
              </div>
              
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
            </div>

            {/* Symptom Log */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-text-primary mb-6">Symptom Log</h3>
              <textarea 
                placeholder="How are you feeling today? Any new symptoms or concerns?"
                className="w-full p-5 rounded-2xl bg-background border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all h-32 mb-6"
                value={moodLog}
                onChange={(e) => setMoodLog(e.target.value)}
              />
              <button className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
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
                  <p className="text-xs text-text-muted font-bold uppercase tracking-widest mt-1">Overall Health Score</p>
                </div>
                <div className="flex items-center gap-1 text-success bg-success/10 px-3 py-1 rounded-lg">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-bold">+12%</span>
                </div>
              </div>

              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={recoveryData}>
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
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-primary p-6 rounded-3xl text-white">
                <History className="w-8 h-8 opacity-50 mb-4" />
                <div className="text-3xl font-bold mb-1">14</div>
                <div className="text-xs opacity-70 font-bold uppercase tracking-wider">Days Streak</div>
              </div>
              <div className="bg-secondary p-6 rounded-3xl text-white">
                <Calendar className="w-8 h-8 opacity-50 mb-4" />
                <div className="text-3xl font-bold mb-1">2</div>
                <div className="text-xs opacity-70 font-bold uppercase tracking-wider">Missed Logs</div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h4 className="font-bold text-text-primary mb-4">Doctor's Note</h4>
              <p className="text-sm text-text-muted italic leading-relaxed">
                "John, your recovery is looking good. Ensure you maintain the walking routine and stay hydrated. We'll review your progress next week."
                <br />
                <span className="font-bold text-primary not-italic mt-2 block">— Dr. Sarah Smith</span>
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RecoveryTracker;
