export const isAppointmentPast = (dateStr, timeStr) => {
  try {
    const now = new Date();
    const apptDate = new Date(dateStr);
    if (isNaN(apptDate.getTime())) return false;
    
    let hours = 9;
    let minutes = 0;
    
    const timeMatch = timeStr.match(/^(\d+):(\d+)\s*(AM|PM)?$/i);
    if (timeMatch) {
      hours = parseInt(timeMatch[1], 10);
      minutes = parseInt(timeMatch[2], 10);
      const ampm = timeMatch[3];
      if (ampm) {
        if (ampm.toUpperCase() === 'PM' && hours < 12) hours += 12;
        if (ampm.toUpperCase() === 'AM' && hours === 12) hours = 0;
      }
    } else {
      const parts = timeStr.split(':');
      if (parts.length >= 2) {
        hours = parseInt(parts[0], 10) || 9;
        minutes = parseInt(parts[1], 10) || 0;
      }
    }
    
    apptDate.setHours(hours, minutes, 0, 0);
    return apptDate < now;
  } catch (err) {
    console.error('Error checking if appointment is past:', err);
    return false;
  }
};

export const autoUpdateMissedAppointments = async (appointments) => {
  const updatedAppts = [];
  for (const appt of appointments) {
    if ((appt.status === 'Pending' || appt.status === 'Confirmed') && isAppointmentPast(appt.date, appt.time)) {
      appt.status = 'Missed';
      await appt.save();
    }
    updatedAppts.push(appt);
  }
  return updatedAppts;
};
