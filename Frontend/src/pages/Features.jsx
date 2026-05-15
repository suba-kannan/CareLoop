import React from 'react';
import { Shield, Zap, Heart, Activity, Lock, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Health Vault",
      description: "Secure, encrypted storage for all your medical records. You control who sees your data."
    },
    {
      icon: <Zap className="w-8 h-8 text-accent" />,
      title: "Instant Booking",
      description: "Book appointments with top specialists in seconds, with real-time availability updates."
    },
    {
      icon: <Heart className="w-8 h-8 text-rose-500" />,
      title: "Care Monitoring",
      description: "Track your recovery progress with smart logs and automated health alerts."
    },
    {
      icon: <Activity className="w-8 h-8 text-success" />,
      title: "Smart Insights",
      description: "AI-powered analytics to help you understand your health trends over time."
    },
    {
      icon: <Lock className="w-8 h-8 text-primary" />,
      title: "Private Consultations",
      description: "Secure video calls and messaging for private discussions with your doctors."
    },
    {
      icon: <Users className="w-8 h-8 text-secondary" />,
      title: "Family Care",
      description: "Manage health records and appointments for your entire family from one account."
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
