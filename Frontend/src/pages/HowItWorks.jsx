import React from 'react';
import { UserPlus, Search, CalendarCheck, ClipboardCheck } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <UserPlus className="w-10 h-10" />,
      title: "Create Account",
      desc: "Sign up and complete your health profile. Securely verify your identity to access premium features."
    },
    {
      icon: <Search className="w-10 h-10" />,
      title: "Find Your Specialist",
      desc: "Browse through thousands of verified doctors by specialty, location, or patient reviews."
    },
    {
      icon: <CalendarCheck className="w-10 h-10" />,
      title: "Book & Consult",
      desc: "Schedule an appointment for a physical visit or a secure video consultation at your convenience."
    },
    {
      icon: <ClipboardCheck className="w-10 h-10" />,
      title: "Follow-up & Recover",
      desc: "Receive digital prescriptions, track your recovery milestones, and stay connected with your care team."
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-black text-text-primary mb-6">How It Works</h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Get started with CareLoop in four simple steps. Your journey to better health begins here.
          </p>
        </div>

        <div className="space-y-16 lg:space-y-0 lg:flex lg:gap-8">
          {steps.map((step, i) => (
            <div key={i} className="flex-1 relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-[2px] bg-gradient-to-r from-primary/20 to-transparent z-0" />
              )}
              <div className="relative z-10 text-center">
                <div className="w-20 h-20 bg-primary text-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-primary/20 transform hover:rotate-6 transition-transform">
                  {step.icon}
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm min-h-[220px]">
                  <span className="text-primary font-black text-4xl opacity-10 absolute top-4 right-8">0{i + 1}</span>
                  <h3 className="text-2xl font-bold text-text-primary mb-4">{step.title}</h3>
                  <p className="text-text-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
