import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BottomNav from '../../components/BottomNav/BottomNav';
import './PetProfile.css';

const PetProfile = () => {
  const { id } = useParams();
  const { pets } = useApp();
  const navigate = useNavigate();
  const pet = pets.find((p) => p.id === parseInt(id));

  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ date: '', time: '', reason: '' });

  if (!pet) return <p style={{ padding: 24 }}>Pet not found.</p>;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setShowForm(false);
    setFormData({ date: '', time: '', reason: '' });
  };

  return (
    <div className="pet-profile-page">
      <div className="profile-topbar">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        <button className="edit-btn">Edit</button>
      </div>

      <div className="profile-hero">
        <div className="profile-avatar-circle">
          <span className="pet-emoji-big">{pet.emoji}</span>
        </div>
        <h2 className="profile-pet-name">{pet.name}</h2>
        <span className="status-badge badge">{pet.status}</span>
      </div>

      <div className="stats-row d-flex gap-3">
        <div className="stat-card">
          <span className="stat-value">{pet.age} yrs</span>
          <span className="stat-label">Age</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{pet.weight} kg</span>
          <span className="stat-label">Weight</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{pet.gender}</span>
          <span className="stat-label">Gender</span>
        </div>
      </div>

      <h3 className="pet-details-heading">Pet Details</h3>

      {submitted && (
        <div className="success-msg">✅ Visit scheduled successfully!</div>
      )}

      {showForm ? (
        <form className="schedule-form" onSubmit={handleSubmit}>
          <label>Date</label>
          <input
            type="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
          />
          <label>Time</label>
          <input
            type="time"
            name="time"
            required
            value={formData.time}
            onChange={handleChange}
          />
          <label>Reason</label>
          <input
            type="text"
            name="reason"
            placeholder="Reason for visit"
            required
            value={formData.reason}
            onChange={handleChange}
          />
          <div className="form-action-row">
            <button type="submit" className="btn-primary">Confirm</button>
            <button type="button" className="btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <div className="action-btn-row">
          <button className="btn-primary" onClick={() => { setSubmitted(false); setShowForm(true); }}>
            Schedule Visit
          </button>
          <button className="btn-outline">Health History</button>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default PetProfile;
