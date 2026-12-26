import { Routes, Route, Navigate } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import KalaLayout from './kala/KalaLayout';
import KalaHome from './kala/KalaHome';
import KalaPortfolio from './kala/KalaPortfolio';
import KalaServices from './kala/KalaServices';
import KalaEstimator from './kala/KalaEstimator';
import KalaConsult from './kala/KalaConsult';

const KalaAtelierDemo = () => {
  return (
    <>
      <SEO
        title="Kala Atelier Interiors | Luxury Architecture & Interior Design Studio"
        description="Editorial multi-page interior design & architecture studio inspired by AD India & Studio Osmosis featuring a filterable portfolio modal, turnkey services, interactive budget estimator, and consultation booking."
        keywords="luxury interior design website react, architecture studio portfolio, turnkey interior estimator, ahmedabad interior designer"
      />
      <KalaLayout>
        <Routes>
          <Route index element={<KalaHome />} />
          <Route path="portfolio" element={<KalaPortfolio />} />
          <Route path="services" element={<KalaServices />} />
          <Route path="estimator" element={<KalaEstimator />} />
          <Route path="consult" element={<KalaConsult />} />
          <Route path="*" element={<Navigate to="/demos/kala-atelier" replace />} />
        </Routes>
      </KalaLayout>
    </>
  );
};

export default KalaAtelierDemo;
