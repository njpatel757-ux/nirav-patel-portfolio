import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import IronVaultLayout from './ironvault/IronVaultLayout';
import IronVaultHome from './ironvault/IronVaultHome';
import IronVaultClasses from './ironvault/IronVaultClasses';
import IronVaultClubs from './ironvault/IronVaultClubs';
import IronVaultCoaches from './ironvault/IronVaultCoaches';
import IronVaultMembership from './ironvault/IronVaultMembership';

const BOOKED_KEY = 'ironvault_booked_classes';

const IronVaultDemo = () => {
  const [bookedIds, setBookedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(BOOKED_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(BOOKED_KEY, JSON.stringify(bookedIds));
  }, [bookedIds]);

  const handleToggleBook = (id, name) => {
    setBookedIds((prev) => {
      if (prev.includes(id)) {
        toast.success(`Cancelled spot for ${name}.`);
        return prev.filter((x) => x !== id);
      }
      toast.success(`Spot reserved for ${name}!`);
      return [...prev, id];
    });
  };

  return (
    <>
      <SEO
        title="IRONVAULT | Multi-Page Performance Fitness Club"
        description="Complete Equinox & Cult.fit inspired boutique gym website featuring Weekly Class Timetable with booking, Flagship Club Locations, Coaches Directory, Membership Comparison Matrix, and 3-Day Guest Pass."
        keywords="fitness club website, gym class booking timetable, personal coaches, membership tiers, react multi page app"
      />
      <IronVaultLayout bookedCount={bookedIds.length}>
        <Routes>
          <Route index element={<IronVaultHome bookedIds={bookedIds} onToggleBook={handleToggleBook} />} />
          <Route path="classes" element={<IronVaultClasses bookedIds={bookedIds} onToggleBook={handleToggleBook} />} />
          <Route path="clubs" element={<IronVaultClubs />} />
          <Route path="coaches" element={<IronVaultCoaches />} />
          <Route path="membership" element={<IronVaultMembership />} />
          <Route path="*" element={<Navigate to="/demos/ironvault-gym" replace />} />
        </Routes>
      </IronVaultLayout>
    </>
  );
};

export default IronVaultDemo;
