import React, { useState, useEffect } from 'react';
import { Search, Filter, Star, Clock, CheckCircle, MapPin, Video, Home as HomeIcon, MessageCircle, X } from 'lucide-react';

const FindDoctor = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestedSpec, setSuggestedSpec] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [maxFee, setMaxFee] = useState(1500);
  const [serviceTypes, setServiceTypes] = useState({
    Teleconsult: true,
    'Clinic Visit': true,
    'Home Visit': true
  });

  // Booking Modal State
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('10:00 AM');

  const symptomMap = {
    'chest pain': 'Cardiologist',
    'heart': 'Cardiologist',
    'fever': 'General Physician',
    'cold': 'General Physician',
    'cough': 'General Physician',
    'flu': 'General Physician',
    'skin rash': 'Dermatologist',
    'acne': 'Dermatologist',
    'stomach ache': 'Gastroenterologist',
    'stomach pain': 'Gastroenterologist',
    'headache': 'Neurologist',
    'migraine': 'Neurologist',
    'anxiety': 'Psychiatrist',
    'depression': 'Psychiatrist',
    'tooth ache': 'Dentist',
    'tooth pain': 'Dentist',
  };

  const fetchDoctors = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;
      if (!token) return;

      const res = await fetch('http://localhost:5000/api/patient/doctors', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setDoctors(await res.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    
    // Suggestion logic
    const found = Object.keys(symptomMap).find(symptom => query.includes(symptom));
    if (found) {
      setSuggestedSpec(symptomMap[found]);
    } else {
      setSuggestedSpec(null);
    }
  };

  const handleBookAppointment = async () => {
    if (!bookingDate || !bookingTime) {
      alert('Please select date and time.');
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;

      const res = await fetch('http://localhost:5000/api/patient/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          doctorName: selectedDoctor.name,
          specialty: selectedDoctor.specialty,
          date: bookingDate,
          time: bookingTime
        })
      });

      if (res.ok) {
        alert('Appointment successfully booked!');
        setSelectedDoctor(null);
        setBookingDate('');
      } else {
        alert('Failed to book appointment');
      }
    } catch (err) {
      console.error(err);
      alert('Error booking appointment');
    }
  };

  const filteredDoctors = doctors.filter(doc => {
    const query = searchQuery.toLowerCase().trim();
    
    // Check symptom mapping
    let specialtyFromSymptom = '';
    if (query) {
      for (const [symptom, specialty] of Object.entries(symptomMap)) {
        if (symptom.includes(query) || query.includes(symptom)) {
          specialtyFromSymptom = specialty.toLowerCase();
          break;
        }
      }
    }

    const matchesSearch = !query ||
      doc.name.toLowerCase().includes(query) ||
      doc.specialty.toLowerCase().includes(query) ||
      (specialtyFromSymptom && doc.specialty.toLowerCase().includes(specialtyFromSymptom)) ||
      (doc.hospital && doc.hospital.toLowerCase().includes(query));

    // Consultation Fee filter
    const matchesFee = doc.consultationFee ? (Number(doc.consultationFee) <= maxFee) : true;

    // Service Type filter
    const docService = doc.consultationType || 'Both';
    const matchesService = 
      (serviceTypes.Teleconsult && (docService === 'Teleconsult' || docService === 'Both')) ||
      (serviceTypes['Clinic Visit'] && (docService === 'Clinic Visit' || docService === 'Both')) ||
      (serviceTypes['Home Visit'] && docService === 'Home Visit');

    return matchesSearch && matchesFee && matchesService;
  });

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header & Search */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Find a Doctor</h1>
          <p className="text-text-muted mb-8">Search for top specialists near you or book a teleconsultation.</p>
          
          <div className="relative max-w-2xl">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by symptom (e.g. chest pain) or specialization..."
              className="w-full pl-14 pr-5 py-5 rounded-2xl border-2 border-gray-100 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all text-lg shadow-sm"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            {suggestedSpec && (
              <div className="absolute left-0 right-0 top-full mt-2 p-4 bg-primary text-white rounded-xl shadow-xl flex items-center justify-between animate-in fade-in slide-in-from-top-2 z-10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">Suggested Specialist: <span className="underline decoration-2">{suggestedSpec}</span></span>
                </div>
                <button 
                  onClick={() => setSearchQuery(suggestedSpec.toLowerCase())}
                  className="px-4 py-2 bg-white text-primary font-bold rounded-lg text-sm hover:bg-gray-100"
                >
                  Show Doctors
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-text-primary">Filters</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-text-primary mb-4 uppercase tracking-wider">Service Type</h4>
                  {['Teleconsult', 'Home Visit', 'Clinic Visit'].map(type => (
                    <label key={type} className="flex items-center gap-3 mb-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={serviceTypes[type]} 
                        onChange={() => setServiceTypes(prev => ({ ...prev, [type]: !prev[type] }))}
                        className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" 
                      />
                      <span className="text-text-muted group-hover:text-text-primary transition-colors">{type}</span>
                    </label>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-bold text-text-primary mb-2 uppercase tracking-wider">Max Fee: ₹{maxFee}</h4>
                  <input 
                    type="range" 
                    min="100" 
                    max="2000" 
                    step="50"
                    value={maxFee} 
                    onChange={(e) => setMaxFee(Number(e.target.value))} 
                    className="w-full accent-primary cursor-pointer" 
                  />
                  <div className="flex justify-between text-xs text-text-muted font-bold mt-1">
                    <span>₹100</span>
                    <span>₹2000</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-secondary to-primary p-8 rounded-3xl text-white shadow-xl">
              <h3 className="text-xl font-bold mb-4">Need Help?</h3>
              <p className="text-sm opacity-80 mb-6 leading-relaxed">Not sure which doctor to consult? Our CareLoop team is ready to guide you.</p>
              <button 
                onClick={() => alert('Launching CareLoop live support chat box... An advisor will join shortly!')}
                className="w-full py-3 bg-white text-primary font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Start Chat
              </button>
            </div>
          </aside>

          {/* Doctor List */}
          <div className="flex-1 space-y-6">
            <div className="flex justify-between items-center mb-4">
              <p className="text-text-muted font-medium">Showing <span className="text-text-primary font-bold">{filteredDoctors.length}</span> doctors</p>
            </div>

            {loading ? (
              <div className="text-center py-20">Loading available medical specialists...</div>
            ) : filteredDoctors.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-gray-150">
                No doctors matching your criteria.
              </div>
            ) : (
              filteredDoctors.map(doctor => (
                <div key={doctor._id} className="group bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all flex flex-col md:flex-row gap-8">
                  <div className="relative shrink-0">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-primary/10 flex items-center justify-center text-primary font-bold text-3xl">
                      {doctor.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-primary/10">
                      <CheckCircle className="w-6 h-6 text-primary fill-primary/10" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-text-primary group-hover:text-primary transition-colors">{doctor.name}</h3>
                        <p className="text-primary font-bold">{doctor.specialty}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="font-bold text-amber-900">{doctor.rating || '4.8'}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                      <div className="flex items-center gap-2 text-text-muted">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-sm">Wait: <span className="font-bold text-text-primary">{doctor.availability || 'Mon - Fri'}</span></span>
                      </div>
                      <div className="flex items-center gap-2 text-text-muted">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-sm">CareLoop Medical Hub</span>
                      </div>
                      <div className="flex items-center gap-2 text-text-muted">
                        <div className="text-primary font-bold">₹{doctor.consultationFee || 500}</div>
                        <span className="text-xs">/ consultation</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {['Teleconsult', 'Clinic Visit', 'Home Visit'].filter(type => {
                        const ct = doctor.consultationType || 'Both';
                        if (ct === 'Both') return type === 'Teleconsult' || type === 'Clinic Visit';
                        return ct === type;
                      }).map(type => (
                        <span key={type} className="px-3 py-1 bg-gray-50 text-text-muted text-xs font-bold rounded-full border border-gray-100 flex items-center gap-2">
                          {type === 'Teleconsult' ? <Video className="w-3 h-3 text-primary" /> : <MapPin className="w-3 h-3 text-primary" />}
                          {type}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button 
                        onClick={() => setSelectedDoctor(doctor)}
                        className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                      >
                        Book Appointment
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Booking Dialog Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[3rem] shadow-2xl max-w-md w-full p-8 relative overflow-hidden">
            <button 
              onClick={() => setSelectedDoctor(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6 text-text-muted" />
            </button>

            <h2 className="text-2xl font-bold text-text-primary mb-2">Book Appointment</h2>
            <p className="text-text-muted mb-6">Select a date and time for your consultation with <span className="font-bold text-primary">{selectedDoctor.name}</span>.</p>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2 uppercase">Select Date</label>
                <input 
                  type="date" 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-text-primary mb-2 uppercase">Select Time Slot</label>
                <select 
                  className="w-full p-4 bg-background border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold"
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                >
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:30 PM">03:30 PM</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setSelectedDoctor(null)} 
                className="flex-1 py-4 bg-gray-50 text-text-muted font-bold rounded-2xl hover:bg-gray-100 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={handleBookAppointment}
                className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindDoctor;
