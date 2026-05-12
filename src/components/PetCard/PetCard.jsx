import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PetCard.css';

const PetCard = ({ pet }) => {
  const navigate = useNavigate();

  return (
    <div className="pet-card" onClick={() => navigate(`/pet/${pet.id}`)}>
      <div className="pet-card-image">
        <span>{pet.emoji}</span>
      </div>
      <div className="pet-card-info">
        <h4>{pet.name}</h4>
        <p>{pet.breed}</p>
      </div>
    </div>
  );
};

export default PetCard;
