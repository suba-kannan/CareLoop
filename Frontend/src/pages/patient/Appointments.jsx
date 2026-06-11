import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User, AlertCircle, CheckCircle2, XCircle, Info } from 'lucide-react';

const Appointments = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchAppointments = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;
      if (!token) return;

      const res = await fetch('http://localhost:5000/api/patient/appointments', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setAppointments(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const cancelAppointment = async (apptId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;
      if (!token) return;

      const res = await fetch(`http://localhost:5000/api/patient/appointments/${apptId}/cancel`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        alert('Appointment cancelled successfully.');
        fetchAppointments();
      } else {
        alert('Failed to cancel appointment.');
      }
    } catch (err) {
      console.error(err);
      alert('Error cancelling appointment.');
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Confirmed':
      case 'Scheduled': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Pending': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Attended':
      case 'Completed': return 'bg-success/10 text-success border-success/20';
      case 'No-Show':
      case 'Missed':
      case 'Cancelled': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  const isPastAppointment = (appt) => {
    if (appt.status === 'Completed' || appt.status === 'Attended' || appt.status === 'Cancelled') {
      return true;
    }
    const apptDate = new Date(appt.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return apptDate < today;
  };

  const filteredAppointments = appointments.filter(a => 
    activeTab === 'upcoming' ? !isPastAppointment(a) : isPastAppointment(a)
  );

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">My Appointments</h1>
            <p className="text-text-muted">Manage your bookings and view your consultation history.</p>
          </div>
          <button 
            onClick={() => navigate('/patient/find-doctor')}
            className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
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
          {loading ? (
            <div className="text-center py-20">Loading appointments...</div>
          ) : filteredAppointments.length > 0 ? (
            filteredAppointments.map((appt) => (
              <div key={appt._id} className="group bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all">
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
                      <p className="text-primary font-semibold mb-4 text-sm">{appt.specialty || 'General Practitioner'}</p>
                      
                      <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 text-sm text-text-muted">
                          <Calendar className="w-4 h-4 text-primary" />
                          {new Date(appt.date).toLocaleDateString()}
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
                    <div className="flex flex-col gap-2">
                      <button 
                        onClick={() => navigate('/patient/find-doctor')}
                        className="w-full py-3 bg-gray-50 text-text-primary font-bold rounded-xl text-sm hover:bg-gray-100 transition-all text-center"
                      >
                        {isPastAppointment(appt) ? 'Rebook' : 'Reschedule'}
                      </button>
                      {!isPastAppointment(appt) && appt.status !== 'Cancelled' && (
                        <button 
                          onClick={() => cancelAppointment(appt._id)}
                          className="w-full py-3 bg-rose-50 text-rose-600 font-bold rounded-xl text-sm hover:bg-rose-100 transition-all text-center"
                        >
                          Cancel Appointment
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
              <button 
                onClick={() => navigate('/patient/find-doctor')}
                className="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg"
              >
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
