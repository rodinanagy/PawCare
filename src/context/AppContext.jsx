import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user] = useState({
    name: 'Rodina',
    fullName: 'Rodina Nagy',
    email: 'rodinanagy@example.com',
  });

  const [pets, setPets] = useState([
    { id: 1, name: 'Buddy', breed: 'Golden Retriever', type: 'dog', age: 3, weight: 28, gender: 'Male', status: 'Healthy', emoji: '🐕' },
    { id: 2, name: 'Mimi', breed: 'Persian Cat', type: 'cat', age: 2, weight: 4, gender: 'Female', status: 'Healthy', emoji: '🐈' },
  ]);

  const [appointments] = useState([
    { id: 1, title: 'Vet Checkup — Buddy', month: 'APR', day: 12, time: '10:30 AM', doctor: 'Dr. Ahmed', petId: 1 },
  ]);

  return (
    <AppContext.Provider value={{ user, pets, setPets, appointments }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
