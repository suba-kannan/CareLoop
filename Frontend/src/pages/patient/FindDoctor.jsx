import React, { useState } from 'react';
import { Search, Filter, Star, Clock, CheckCircle, MapPin, Video, Home as HomeIcon, MessageCircle } from 'lucide-react';

const FindDoctor = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestedSpec, setSuggestedSpec] = useState(null);

  const symptomMap = {
    'chest pain': 'Cardiologist',
    'fever': 'General Physician',
    'skin rash': 'Dermatologist',
    'stomach ache': 'Gastroenterologist',
    'headache': 'Neurologist',
    'anxiety': 'Psychiatrist',
    'tooth ache': 'Dentist',
  };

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

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Smith',
      specialty: 'Cardiologist',
      rating: 4.9,
      reviews: 120,
      waitTime: '15 min',
      verified: true,
      image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200',
      languages: ['English', 'Spanish'],
      types: ['Teleconsult', 'Clinic Visit'],
      fee: '$100',
    },
    {
      id: 2,
      name: 'Dr. James Wilson',
      specialty: 'Dermatologist',
      rating: 4.7,
      reviews: 85,
      waitTime: '30 min',
      verified: true,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200',
      languages: ['English', 'French'],
      types: ['Teleconsult', 'Home Visit'],
      fee: '$120',
    },
    {
      id: 3,
      name: 'Dr. Emily Chen',
      specialty: 'General Physician',
      rating: 4.8,
      reviews: 210,
      waitTime: '10 min',
      verified: true,
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200',
      languages: ['English', 'Mandarin', 'Cantonese'],
      types: ['Clinic Visit'],
      fee: '$80',
    },
  ];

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
              <div className="absolute left-0 right-0 top-full mt-2 p-4 bg-primary text-white rounded-xl shadow-xl flex items-center justify-between animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">Suggested Specialist: <span className="underline decoration-2">{suggestedSpec}</span></span>
                </div>
                <button className="px-4 py-2 bg-white text-primary font-bold rounded-lg text-sm hover:bg-gray-100">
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
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" />
                      <span className="text-text-muted group-hover:text-text-primary transition-colors">{type}</span>
                    </label>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-bold text-text-primary mb-4 uppercase tracking-wider">Gender</h4>
                  {['Female Doctor', 'Male Doctor'].map(gender => (
                    <label key={gender} className="flex items-center gap-3 mb-3 cursor-pointer group">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" />
                      <span className="text-text-muted group-hover:text-text-primary transition-colors">{gender}</span>
                    </label>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-bold text-text-primary mb-4 uppercase tracking-wider">Languages</h4>
                  {['English', 'Spanish', 'French', 'Hindi'].map(lang => (
                    <label key={lang} className="flex items-center gap-3 mb-3 cursor-pointer group">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" />
                      <span className="text-text-muted group-hover:text-text-primary transition-colors">{lang}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-secondary to-primary p-8 rounded-3xl text-white shadow-xl">
              <h3 className="text-xl font-bold mb-4">Need Help?</h3>
              <p className="text-sm opacity-80 mb-6 leading-relaxed">Not sure which doctor to consult? Our AI assistant can help you based on your symptoms.</p>
              <button className="w-full py-3 bg-white text-primary font-bold rounded-xl flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Start Chat
              </button>
            </div>
          </aside>

          {/* Doctor List */}
          <div className="flex-1 space-y-6">
            <div className="flex justify-between items-center mb-4">
              <p className="text-text-muted font-medium">Showing <span className="text-text-primary font-bold">45</span> doctors</p>
              <select className="bg-transparent border-none text-sm font-bold outline-none">
                <option>Most Relevant</option>
                <option>Highest Rated</option>
                <option>Wait Time: Lowest</option>
              </select>
            </div>

            {doctors.map(doctor => (
              <div key={doctor.id} className="group bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all flex flex-col md:flex-row gap-8">
                <div className="relative">
                  <img src={doctor.image} alt={doctor.name} className="w-32 h-32 md:w-40 md:h-40 rounded-3xl object-cover" />
                  {doctor.verified && (
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-primary/10">
                      <CheckCircle className="w-6 h-6 text-primary fill-primary/10" />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-text-primary group-hover:text-primary transition-colors">{doctor.name}</h3>
                      <p className="text-primary font-bold">{doctor.specialty}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="font-bold text-amber-900">{doctor.rating}</span>
                      <span className="text-amber-700 text-xs font-medium">({doctor.reviews} reviews)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    <div className="flex items-center gap-2 text-text-muted">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-sm">Wait: <span className="font-bold text-text-primary">{doctor.waitTime}</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-text-muted">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-sm">New York, NY</span>
                    </div>
                    <div className="flex items-center gap-2 text-text-muted">
                      <div className="text-primary font-bold">{doctor.fee}</div>
                      <span className="text-xs">/ consultation</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {doctor.types.map(type => (
                      <span key={type} className="px-3 py-1 bg-gray-50 text-text-muted text-xs font-bold rounded-full border border-gray-100 flex items-center gap-2">
                        {type === 'Teleconsult' ? <Video className="w-3 h-3" /> : type === 'Home Visit' ? <HomeIcon className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                        {type}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                      Book Appointment
                    </button>
                    <button className="px-8 py-4 bg-white border-2 border-primary text-primary font-bold rounded-2xl hover:bg-primary/5 transition-all">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindDoctor;
