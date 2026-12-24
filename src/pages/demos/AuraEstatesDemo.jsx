import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import { INITIAL_PROPERTIES } from './aura/auraData';
import AuraLayout from './aura/AuraLayout';
import AuraHome from './aura/AuraHome';
import AuraListings from './aura/AuraListings';
import AuraPropertyDetail from './aura/AuraPropertyDetail';
import AuraEmiCalculator from './aura/AuraEmiCalculator';
import AuraPostProperty from './aura/AuraPostProperty';

const SHORTLIST_KEY = 'aura_shortlist_ids';
const USER_LISTINGS_KEY = 'aura_user_listings';

const AuraEstatesDemo = () => {
  const [shortlistIds, setShortlistIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SHORTLIST_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [userListings, setUserListings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_LISTINGS_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(SHORTLIST_KEY, JSON.stringify(shortlistIds));
  }, [shortlistIds]);

  useEffect(() => {
    localStorage.setItem(USER_LISTINGS_KEY, JSON.stringify(userListings));
  }, [userListings]);

  const properties = [...userListings, ...INITIAL_PROPERTIES];

  const handleToggleShortlist = (id) => {
    setShortlistIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((x) => x !== id);
      }
      toast.success('Property saved to your shortlist.');
      return [...prev, id];
    });
  };

  const handleAddProperty = (prop) => {
    setUserListings((prev) => [prop, ...prev]);
  };

  return (
    <>
      <SEO
        title="Aura Estates | Multi-Page Real Estate Portal (99acres / Housing Style)"
        description="Complete Indian real estate portal inspired by 99acres & Housing.com featuring Buy/Rent/New Projects search, Listings with Grid/List & filters, Property Detail Pages, Home Loan EMI Calculator, Shortlist, and Post Property wizard."
        keywords="real estate portal react, 99acres clone, housing.com inspired ui, property listings search, emi calculator"
      />
      <AuraLayout shortlistCount={shortlistIds.length}>
        <Routes>
          <Route index element={<AuraHome properties={properties} shortlistIds={shortlistIds} onToggleShortlist={handleToggleShortlist} />} />
          <Route path="listings" element={<AuraListings properties={properties} shortlistIds={shortlistIds} onToggleShortlist={handleToggleShortlist} />} />
          <Route path="property/:slug" element={<AuraPropertyDetail properties={properties} shortlistIds={shortlistIds} onToggleShortlist={handleToggleShortlist} />} />
          <Route path="emi" element={<AuraEmiCalculator />} />
          <Route path="post-property" element={<AuraPostProperty onAddProperty={handleAddProperty} />} />
          <Route path="*" element={<Navigate to="/demos/aura-estates" replace />} />
        </Routes>
      </AuraLayout>
    </>
  );
};

export default AuraEstatesDemo;
