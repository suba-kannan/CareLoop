import React from 'react';
import { User, Activity, Building2, Stethoscope } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      title: "For Patients",
      icon: <User className="w-12 h-12 text-primary" />,
      desc: "Empower yourself with complete control over your health journey. Access specialists, manage records, and track recovery effortlessly.",
      features: ["Personal Health Vault", "Family Health Management", "Recovery Tracking", "Telemedicine Access"]
    },
    {
      title: "For Doctors",
      icon: <Stethoscope className="w-12 h-12 text-accent" />,
      desc: "Optimize your practice with smart scheduling, digital prescriptions, and automated patient monitoring tools.",
      features: ["Patient Dashboard", "Smart Scheduling", "Digital Prescriptions", "Recovery Monitoring"]
    },
    {
      title: "For Hospitals",
      icon: <Building2 className="w-12 h-12 text-success" />,
      desc: "Streamline operations across departments with unified health records and advanced system monitoring.",
      features: ["Centralized Records", "Staff Management", "Operational Analytics", "Resource Planning"]
    },
    {
      title: "Remote Care",
      icon: <Activity className="w-12 h-12 text-rose-500" />,
      desc: "Break the barriers of distance with our secure, high-definition teleconsultation and remote monitoring platform.",
      features: ["Secure Video Calls", "Real-time Monitoring", "Emergency Alerts", "Digital Triage"]
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-text-primary mb-6">Our Solutions</h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Tailored digital healthcare solutions for every stakeholder in the ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((s, i) => (
            <div key={i} className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all flex flex-col md:flex-row gap-10">
              <div className="w-24 h-24 bg-gray-50 rounded-[2rem] flex items-center justify-center shrink-0 mx-auto md:mx-0">
                {s.icon}
              </div>
              <div>
                <h3 className="text-3xl font-bold text-text-primary mb-4">{s.title}</h3>
                <p className="text-text-muted leading-relaxed mb-8">{s.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {s.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm font-bold text-text-primary">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Solutions;
