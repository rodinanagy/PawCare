import React from 'react';
import { useApp } from '../../context/AppContext';
import SettingsItem from '../../components/SettingsItem/SettingsItem';
import BottomNav from '../../components/BottomNav/BottomNav';
import { settingsSections } from '../../data/mockData';
import './Settings.css';

const Settings = () => {
  const { user } = useApp();

  return (
    <div className="settings-page">
      <h2 className="settings-heading">Settings</h2>

      <div className="user-info-card">
        <h4>{user.fullName}</h4>
        <p>{user.email}</p>
      </div>

      {settingsSections.map((section) => (
        <div key={section.title} className="settings-group mb-4">
          <p className="settings-group-title">{section.title}</p>
          {section.items.map((item) => (
            <SettingsItem key={item} label={item} />
          ))}
        </div>
      ))}

      <button className="logout-btn">Log Out</button>

      <BottomNav />
    </div>
  );
};

export default Settings;
