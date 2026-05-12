import React from 'react';
import './AppointmentCard.css';

const AppointmentCard = ({ appointment }) => (
  <div className="appointment-card">
    <div className="appointment-date">
      <span className="apt-month">{appointment.month}</span>
      <span className="apt-day">{appointment.day}</span>
    </div>
    <div className="appointment-details">
      <h4>{appointment.title}</h4>
      <p>{appointment.time} · {appointment.doctor}</p>
    </div>
  </div>
);

export default AppointmentCard;
