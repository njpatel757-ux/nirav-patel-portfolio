import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import AureliaLayout from './aurelia/AureliaLayout';
import AureliaHome from './aurelia/AureliaHome';
import AureliaModels from './aurelia/AureliaModels';
import AureliaModelDetail from './aurelia/AureliaModelDetail';
import AureliaConfigurator from './aurelia/AureliaConfigurator';
import AureliaCompare from './aurelia/AureliaCompare';
import AureliaDealers from './aurelia/AureliaDealers';

const COMPARE_KEY = 'aurelia_compare_ids';

const LuxuryShowroomDemo = () => {
  const [compareIds, setCompareIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]');
      return Array.isArray(saved) ? saved.slice(0, 3) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(COMPARE_KEY, JSON.stringify(compareIds));
  }, [compareIds]);

  const handleToggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        toast.error('You can compare up to 3 models at a time.');
        return prev;
      }
      toast.success('Added to comparison matrix.');
      return [...prev, id];
    });
  };

  const handleClearCompare = () => {
    setCompareIds([]);
    toast.success('Comparison cleared.');
  };

  return (
    <>
      <SEO
        title="Aurelia Motors | Multi-Page Luxury Automotive Showcase"
        description="Complete Porsche-inspired luxury automotive website featuring Model Finder, Model Detail Pages, step-by-step Build & Price Configurator, Side-by-Side Compare, and Dealer Locator."
        keywords="luxury automotive website, car configurator, porsche inspired ui, model comparison, dealer locator"
      />
      <AureliaLayout compareCount={compareIds.length}>
        <Routes>
          <Route index element={<AureliaHome compareIds={compareIds} onToggleCompare={handleToggleCompare} />} />
          <Route path="models" element={<AureliaModels compareIds={compareIds} onToggleCompare={handleToggleCompare} />} />
          <Route path="models/:slug" element={<AureliaModelDetail compareIds={compareIds} onToggleCompare={handleToggleCompare} />} />
          <Route path="configurator" element={<AureliaConfigurator />} />
          <Route path="configurator/:slug" element={<AureliaConfigurator />} />
          <Route
            path="compare"
            element={
              <AureliaCompare
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onClearCompare={handleClearCompare}
              />
            }
          />
          <Route path="dealers" element={<AureliaDealers />} />
          <Route path="*" element={<Navigate to="/demos/luxury-showroom" replace />} />
        </Routes>
      </AureliaLayout>
    </>
  );
};

export default LuxuryShowroomDemo;
