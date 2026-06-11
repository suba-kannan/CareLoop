import React from 'react';
import { Shield, Zap, Heart, Activity, Lock, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Activity className="w-8 h-8 text-primary" />,
      title: "Recovery Tracker",
      description: "Intelligent checklist and progress visualization for your healing journey."
    },
    {
      icon: <Shield className="w-8 h-8 text-secondary" />,
      title: "Health Vault",
      description: "Secure, encrypted storage for all your medical records and lab reports."
    },
    {
      icon: <Heart className="w-8 h-8 text-rose-500" />,
      title: "MindSpace",
      description: "Mental health tools, mood tracking, and guided breathing exercises."
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Find Doctor",
      description: "Search and connect with top specialists based on your specific needs."
    },
    {
      icon: <Zap className="w-8 h-8 text-warning" />,
      title: "Live Queue",
      description: "Real-time appointment tracking to save your valuable time at the clinic."
    },
    {
      icon: <Lock className="w-8 h-8 text-primary" />,
      title: "Digital RX",
      description: "Access and manage your prescriptions securely from any device."
    },
    {
      icon: <Shield className="w-8 h-8 text-success" />,
      title: "TeleHealth",
      description: "Consult with doctors from the comfort of your home via video calls."
    },
    {
      icon: <Activity className="w-8 h-8 text-primary" />,
      title: "Health Insights",
      description: "Data-driven analytics to understand your health trends and progress."
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-text-primary mb-6">Our Features</h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Experience the next generation of healthcare management with our comprehensive suite of tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all group">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">{f.title}</h3>
              <p className="text-text-muted leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
