import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  Smile, Frown, Meh, Laugh, Angry, 
  Wind, MessageCircle, Users, ArrowRight,
  ShieldAlert, Info, Heart
} from 'lucide-react';

const MindSpace = () => {
  const [mood, setMood] = useState(null);
  const [reflection, setReflection] = useState('');
  const [isBreathing, setIsBreathing] = useState(false);
  const [breatheStage, setBreatheStage] = useState('Inhale');

  const moodData = [
    { day: 'Mon', score: 3 },
    { day: 'Tue', score: 4 },
    { day: 'Wed', score: 2 },
    { day: 'Thu', score: 5 },
    { day: 'Fri', score: 4 },
    { day: 'Sat', score: 4 },
    { day: 'Sun', score: 3 },
  ];

  const supportRooms = [
    { title: 'Anxiety Support', users: 124, icon: <ShieldAlert className="text-rose-500" /> },
    { title: 'Work Stress', users: 89, icon: <MessageCircle className="text-blue-500" /> },
    { title: 'Grief & Loss', users: 56, icon: <Heart className="text-secondary" /> },
  ];

  const groundingSteps = [
    { num: 5, text: 'Things you can SEE' },
    { num: 4, text: 'Things you can TOUCH' },
    { num: 3, text: 'Things you can HEAR' },
    { num: 2, text: 'Things you can SMELL' },
    { num: 1, text: 'Thing you can TASTE' },
  ];

  // Box Breathing Logic
  useEffect(() => {
    let timer;
    if (isBreathing) {
      const stages = ['Inhale', 'Hold', 'Exhale', 'Hold'];
      let currentIdx = 0;
      
      timer = setInterval(() => {
        currentIdx = (currentIdx + 1) % 4;
        setBreatheStage(stages[currentIdx]);
      }, 4000); // 4 seconds per stage
    }
    return () => clearInterval(timer);
  }, [isBreathing]);

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-text-primary mb-2">MindSpace</h1>
          <p className="text-text-muted">A private, anonymous space for your mental wellness.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Mood & Charts */}
          <div className="lg:col-span-7 space-y-8">
            {/* Mood Check-in */}
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-bold text-text-primary mb-8">How are you feeling, Anonymous?</h3>
              <div className="flex justify-between gap-4 mb-10">
                {[
                  { icon: <Angry className="w-8 h-8" />, label: 'Angry', score: 1 },
                  { icon: <Frown className="w-8 h-8" />, label: 'Sad', score: 2 },
                  { icon: <Meh className="w-8 h-8" />, label: 'Meh', score: 3 },
                  { icon: <Smile className="w-8 h-8" />, label: 'Good', score: 4 },
                  { icon: <Laugh className="w-8 h-8" />, label: 'Great', score: 5 },
                ].map((m) => (
                  <button
                    key={m.score}
                    onClick={() => setMood(m.score)}
                    className={`flex flex-col items-center gap-3 flex-1 p-4 rounded-2xl transition-all ${mood === m.score ? 'bg-primary text-white shadow-xl scale-110' : 'bg-background text-text-muted hover:bg-gray-50'}`}
                  >
                    {m.icon}
                    <span className="text-xs font-bold uppercase tracking-wider">{m.label}</span>
                  </button>
                ))}
              </div>
              <textarea 
                placeholder="Briefly reflect on your mood... (Optional)"
                className="w-full p-6 rounded-[2rem] bg-background border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all h-32 mb-6"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
              />
              <button className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20">
                Save Reflection
              </button>
            </div>

            {/* Mood Trend */}
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-bold text-text-primary">Weekly Mood Trend</h3>
                <span className="text-xs font-bold text-primary uppercase tracking-widest">Steady Progress</span>
              </div>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={moodData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis 
                      dataKey="day" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748B', fontSize: 12}}
                      dy={10}
                    />
                    <YAxis hide domain={[0, 6]} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#F4845F" 
                      strokeWidth={4} 
                      dot={{ r: 6, fill: '#F4845F', stroke: '#fff', strokeWidth: 2 }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Right Column: Tools & Support */}
          <div className="lg:col-span-5 space-y-8">
            {/* Box Breathing Tool */}
            <div className="bg-secondary p-10 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <Wind className="w-6 h-6" />
                  <h3 className="text-xl font-bold">Box Breathing</h3>
                </div>
                
                <div className="flex flex-col items-center justify-center py-10">
                  <div className={`w-40 h-40 rounded-full border-8 border-white/20 flex items-center justify-center relative transition-all duration-[4000ms] ${isBreathing ? (breatheStage === 'Inhale' || breatheStage === 'Hold' ? 'scale-125' : 'scale-75') : ''}`}>
                    <div className="text-2xl font-bold animate-pulse">{isBreathing ? breatheStage : 'Ready?'}</div>
                  </div>
                  
                  <button 
                    onClick={() => setIsBreathing(!isBreathing)}
                    className="mt-12 px-10 py-4 bg-white text-secondary font-bold rounded-2xl shadow-2xl hover:scale-105 transition-all"
                  >
                    {isBreathing ? 'Stop Exercise' : 'Start 4-4-4-4 Cycle'}
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            </div>

            {/* Anonymous Support Rooms */}
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-text-primary mb-8 flex items-center gap-3">
                Peer Support
                <Users className="w-5 h-5 text-text-muted" />
              </h3>
              <div className="space-y-4 mb-8">
                {supportRooms.map((room, idx) => (
                  <button key={idx} className="w-full flex items-center justify-between p-5 rounded-[1.5rem] bg-background border border-transparent hover:border-primary/20 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                        {room.icon}
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-text-primary group-hover:text-primary transition-colors">{room.title}</p>
                        <p className="text-xs text-text-muted font-medium">{room.users} online</p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-text-muted group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
              <button className="w-full py-4 bg-accent text-white font-bold rounded-2xl shadow-lg shadow-accent/20">
                Talk to a Professional
              </button>
            </div>

            {/* Grounding Technique */}
            <div className="bg-background border border-gray-100 p-8 rounded-[3rem]">
              <div className="flex items-center gap-3 mb-6">
                <Info className="w-5 h-5 text-primary" />
                <h4 className="font-bold text-text-primary">Grounding 5-4-3-2-1</h4>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {groundingSteps.map((step) => (
                  <div key={step.num} className="flex items-center gap-4 text-sm">
                    <span className="w-8 h-8 bg-white text-primary rounded-lg flex items-center justify-center font-bold shadow-sm">{step.num}</span>
                    <span className="text-text-muted font-medium">{step.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MindSpace;
