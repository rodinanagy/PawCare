import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import QuickActionCard from '../../components/QuickActionCard/QuickActionCard';
import PetCard from '../../components/PetCard/PetCard';
import AppointmentCard from '../../components/AppointmentCard/AppointmentCard';
import BottomNav from '../../components/BottomNav/BottomNav';
import { quickActions } from '../../data/mockData';
import './Home.css';

const Home = () => {
  const { user, pets, appointments } = useApp();
  const [search, setSearch] = useState('');
  const [breedTip, setBreedTip] = useState('');

  useEffect(() => {
    fetch('https://dog.ceo/api/breeds/list/random/1')
      .then((res) => res.json())
      .then((data) => {
        if (data.message?.[0]) {
          const breed = data.message[0].replace(/-/g, ' ');
          setBreedTip(`Fun fact: Did you know about the ${breed}?`);
        }
      })
      .catch(() => {});
  }, []);

  const filteredPets = pets.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.breed.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-page">
      <div className="home-header d-flex align-items-center justify-content-between">
        <div>
          <p className="greeting">Good Morning 👋</p>
          <h2 className="user-name">{user.name}</h2>
        </div>
        <div className="avatar" style={{ background: '#F4C9B3', color: '#e87040' }}>
          {user.name[0]}
        </div>
      </div>

      <div className="search-bar">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search pets, vets, tips..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {breedTip && <p className="tip-banner">{breedTip}</p>}

      <section className="section">
        <h3 className="section-title">Quick Actions</h3>
        <div className="quick-actions-row d-flex gap-2">
          {quickActions.map((action) => (
            <QuickActionCard
              key={action.id}
              icon={action.icon}
              label={action.label}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h3 className="section-title">My Pets</h3>
          <button className="see-all-btn">See All</button>
        </div>
        <div className="pets-row">
          {filteredPets.length > 0 ? (
            filteredPets.map((pet) => <PetCard key={pet.id} pet={pet} />)
          ) : (
            <p className="no-results">No pets found.</p>
          )}
        </div>
      </section>

      <section className="section">
        <h3 className="section-title">Upcoming Appointments</h3>
        {appointments.map((apt) => (
          <AppointmentCard key={apt.id} appointment={apt} />
        ))}
      </section>

      <BottomNav />
    </div>
  );
};

export default Home;
