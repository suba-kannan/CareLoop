import React, { useState } from 'react';
import { Calendar, Clock, ChevronRight, User, AlertCircle, CheckCircle2, XCircle, Info } from 'lucide-react';

const Appointments = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const appointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Smith',
      specialty: 'Cardiologist',
      date: 'Oct 24, 2025',
      time: '10:30 AM',
      status: 'Scheduled',
      queue: 3,
      isSoon: true,
      formSubmitted: false,
    },
    {
      id: 2,
      doctor: 'Dr. James Wilson',
      specialty: 'Dermatologist',
      date: 'Oct 28, 2025',
      time: '02:00 PM',
      status: 'Scheduled',
      queue: 0,
      isSoon: false,
      formSubmitted: true,
    },
    {
      id: 3,
      doctor: 'Dr. Emily Chen',
      specialty: 'General Physician',
      date: 'Oct 15, 2025',
      time: '11:00 AM',
      status: 'Attended',
      queue: 0,
      isSoon: false,
      formSubmitted: true,
      isPast: true,
    },
  ];

  const filteredAppointments = appointments.filter(a => activeTab === 'upcoming' ? !a.isPast : a.isPast);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Attended': return 'bg-success/10 text-success border-success/20';
      case 'No-Show': return 'bg-warning/10 text-warning border-warning/20';
      case 'Cancelled': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">My Appointments</h1>
            <p className="text-text-muted">Manage your bookings and view your consultation history.</p>
          </div>
          <button className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            Book New Appointment
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-white rounded-2xl border border-gray-100 w-fit mb-10 shadow-sm">
          {['upcoming', 'past'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2.5 rounded-xl text-sm font-bold capitalize transition-all ${activeTab === tab ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-muted hover:text-text-primary'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-6">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((appt) => (
              <div key={appt.id} className="group bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all">
                <div className="flex flex-col md:flex-row justify-between gap-8">
                  {/* Info */}
                  <div className="flex-1 flex gap-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                      <User className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold text-text-primary">{appt.doctor}</h3>
                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border uppercase ${getStatusStyle(appt.status)}`}>
                          {appt.status}
                        </span>
                      </div>
                      <p className="text-primary font-semibold mb-4 text-sm">{appt.specialty}</p>
                      
                      <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 text-sm text-text-muted">
                          <Calendar className="w-4 h-4 text-primary" />
                          {appt.date}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-text-muted">
                          <Clock className="w-4 h-4 text-primary" />
                          {appt.time}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status/Actions */}
                  <div className="md:w-64 space-y-4">
                    {appt.isSoon && !appt.isPast && (
                      <div className="p-3 bg-amber-50 text-amber-700 rounded-xl border border-amber-100 flex items-center gap-3 animate-pulse">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span className="text-xs font-bold leading-tight">Appointment starts in less than 24 hours!</span>
                      </div>
                    )}
                    
                    {appt.queue > 0 && !appt.isPast && (
                      <div className="p-3 bg-primary/5 text-primary rounded-xl border border-primary/10 flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-bold text-sm">
                          {appt.queue}
                        </div>
                        <span className="text-xs font-bold leading-tight">You are currently {appt.queue === 1 ? '1st' : appt.queue === 2 ? '2nd' : '3rd'} in the live queue.</span>
                      </div>
                    )}

                    {!appt.formSubmitted && !appt.isPast && (
                      <button className="w-full py-3 bg-secondary text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-secondary/90 transition-all">
                        <Info className="w-4 h-4" />
                        Fill Symptom Form
                      </button>
                    )}

                    <div className="flex gap-2">
                      <button className="flex-1 py-3 bg-gray-50 text-text-primary font-bold rounded-xl text-sm hover:bg-gray-100 transition-all">
                        {appt.isPast ? 'Rebook' : 'Reschedule'}
                      </button>
                      {!appt.isPast && (
                        <button className="p-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-all border border-transparent hover:border-rose-100">
                          <XCircle className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-10 h-10 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">No {activeTab} appointments</h3>
              <p className="text-text-muted mb-8">You haven't booked any medical consultations yet.</p>
              <button className="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg">
                Book One Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointments;
