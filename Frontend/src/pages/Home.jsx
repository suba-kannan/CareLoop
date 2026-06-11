import React from 'react';
import { 
  Heart, Shield, Zap, Users, 
  ArrowRight, CheckCircle, Activity, 
  Globe, MessageSquare, Lock, Award,
  User, ShieldCheck, UserCog
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { openAuthModal } = useAuth();

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,#6B3FA010,transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-8">
                <Award className="w-4 h-4" />
                Trusted by 10,000+ Healthcare Providers
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-text-primary leading-[1.1] mb-8">
                The Intelligent Way to <span className="text-primary">Manage Health</span>
              </h1>
              <p className="text-xl text-text-muted mb-12">
                CareLoop bridges the gap between patients, families, and doctors with an all-in-one platform for recovery tracking, health records, and seamless communication.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button 
                  onClick={() => openAuthModal('register')}
                  className="w-full sm:w-auto px-10 py-5 bg-primary text-white font-bold rounded-[2rem] shadow-2xl shadow-primary/30 hover:bg-primary-dark hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute -inset-4 bg-primary/20 blur-[100px] rounded-full" />
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2000" 
                alt="Healthcare Innovation" 
                className="relative rounded-[3rem] shadow-2xl border border-white/20 object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-xl border border-gray-100 animate-bounce-slow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-success/10 text-success rounded-2xl flex items-center justify-center">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-text-muted uppercase">Live Status</p>
                    <p className="text-lg font-black text-text-primary">98% Recovery Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Core Features</h2>
            <h3 className="text-4xl font-extrabold text-text-primary">Everything you need in one place</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Activity className="w-8 h-8" />,
                title: 'Recovery Tracker',
                desc: 'Intelligent checklist and progress visualization for your healing journey.'
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Health Vault',
                desc: 'Securely store and share lab reports, prescriptions, and medical history.'
              },
              {
                icon: <MessageSquare className="w-8 h-8" />,
                title: 'MindSpace',
                desc: 'Mental health tools, mood tracking, and guided breathing exercises.'
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Find Doctor',
                desc: 'Search and connect with top specialists based on your specific needs.'
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Live Queue',
                desc: 'Real-time appointment tracking to save your valuable time.'
              },
              {
                icon: <Lock className="w-8 h-8" />,
                title: 'Digital RX',
                desc: 'Access and manage your prescriptions securely from any device.'
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: 'TeleHealth',
                desc: 'Consult with doctors from the comfort of your home via video calls.'
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: 'Health Insights',
                desc: 'Data-driven analytics to understand your health trends and progress.'
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-[2.5rem] bg-background border border-gray-50 hover:border-primary/20 hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-bold text-text-primary mb-3">{feature.title}</h4>
                <p className="text-sm text-text-muted leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] -z-10 rounded-full" />
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
                alt="CareLoop App" 
                className="rounded-[3rem] shadow-2xl"
              />
            </div>
            <div className="space-y-10">
              <div>
                <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Simple Workflow</h2>
                <h3 className="text-4xl font-extrabold text-text-primary leading-tight">Simplified healthcare for everyone</h3>
              </div>
              <div className="space-y-8">
                {[
                  { step: '01', title: 'Create Profile', desc: 'Join as a patient or doctor in seconds.' },
                  { step: '02', title: 'Connect & Share', desc: 'Sync your records and connect with your care team.' },
                  { step: '03', title: 'Monitor Progress', desc: 'Track recovery and get real-time health insights.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-4xl font-black text-primary/10">{item.step}</span>
                    <div>
                      <h4 className="text-lg font-bold text-text-primary mb-2">{item.title}</h4>
                      <p className="text-text-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-white/60 uppercase tracking-[0.2em] mb-4">Role-Based Solutions</h2>
            <h3 className="text-4xl font-extrabold">Tailored for your specific needs</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { role: 'Patients', icon: <User className="w-6 h-6" />, items: ['Track recovery', 'Manage vault', 'Book sessions'] },
              { role: 'Doctors', icon: <ShieldCheck className="w-6 h-6" />, items: ['Digital RX', 'Live queue', 'Analytics'] },
            ].map((sol, i) => (
              <div key={i} className="p-10 rounded-[3rem] bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-lg">
                    {sol.icon}
                  </div>
                  <h4 className="text-2xl font-bold">{sol.role}</h4>
                </div>
                <ul className="space-y-4">
                  {sol.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-white/80 font-medium">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-gray-100 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-accent" />
            <h3 className="text-4xl md:text-5xl font-extrabold text-text-primary mb-8">Ready to transform your health experience?</h3>
            <p className="text-lg text-text-muted mb-12 max-w-2xl mx-auto">
              Join thousands of users who have already taken control of their healthcare journey with CareLoop.
            </p>
            <button 
              onClick={() => openAuthModal('register')}
              className="px-12 py-5 bg-primary text-white font-bold rounded-[2rem] shadow-2xl shadow-primary/30 hover:bg-primary-dark transition-all"
            >
              Create Your Account
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
