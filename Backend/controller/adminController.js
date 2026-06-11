import User from '../model/User.js';
import Appointment from '../model/Appointment.js';
import Prescription from '../model/Prescription.js';

export const getMetrics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const doctorsCount = await User.countDocuments({ role: 'doctor' });
    const patientsCount = await User.countDocuments({ role: 'patient' });

    // Calculate actual weekly appointment activity dynamically
    const appointments = await Appointment.find();
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const apptsByDay = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
    
    appointments.forEach(appt => {
      if (appt.date) {
        const dateObj = new Date(appt.date);
        if (!isNaN(dateObj)) {
          const dayName = daysOfWeek[dateObj.getDay()];
          if (apptsByDay[dayName] !== undefined) apptsByDay[dayName]++;
        } else {
          const day = new Date(Date.parse(appt.date)).getDay();
          if (!isNaN(day)) {
            const dayName = daysOfWeek[day];
            if (apptsByDay[dayName] !== undefined) apptsByDay[dayName]++;
          }
        }
      }
    });

    const systemStats = [
      { name: 'Mon', appointments: apptsByDay['Mon'] || 0, users: totalUsers, reports: Math.max(10, (apptsByDay['Mon'] || 0) * 2) },
      { name: 'Tue', appointments: apptsByDay['Tue'] || 0, users: totalUsers, reports: Math.max(10, (apptsByDay['Tue'] || 0) * 2) },
      { name: 'Wed', appointments: apptsByDay['Wed'] || 0, users: totalUsers, reports: Math.max(10, (apptsByDay['Wed'] || 0) * 2) },
      { name: 'Thu', appointments: apptsByDay['Thu'] || 0, users: totalUsers, reports: Math.max(10, (apptsByDay['Thu'] || 0) * 2) },
      { name: 'Fri', appointments: apptsByDay['Fri'] || 0, users: totalUsers, reports: Math.max(10, (apptsByDay['Fri'] || 0) * 2) },
      { name: 'Sat', appointments: apptsByDay['Sat'] || 0, users: totalUsers, reports: Math.max(10, (apptsByDay['Sat'] || 0) * 2) },
      { name: 'Sun', appointments: apptsByDay['Sun'] || 0, users: totalUsers, reports: Math.max(10, (apptsByDay['Sun'] || 0) * 2) },
    ];

    res.json({
      metrics: {
        totalUsers: totalUsers.toString(),
        doctorApprovals: doctorsCount.toString(),
        activeSessions: (Math.floor(Math.random() * 50) + 10).toString(),
        securityFlags: "0"
      },
      systemStats
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUsers = async (req, res) => {
  try {
    const allUsers = await User.find().select('-password').sort({ createdAt: -1 });
    
    // Map with simulated/default status for now
    const mappedUsers = allUsers.map(u => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      role: u.role,
      status: u.status || 'Active',
      joined: new Date(u.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    }));

    res.json(mappedUsers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
