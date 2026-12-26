import { Routes, Route, Navigate } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import HealthLayout from './healthcare/HealthLayout';
import HealthHome from './healthcare/HealthHome';
import HealthDoctors from './healthcare/HealthDoctors';
import HealthPackages from './healthcare/HealthPackages';
import HealthBook from './healthcare/HealthBook';

const MedicalClinicDemo = () => {
  return (
    <>
      <SEO
        title="HealthCare+ | Multi-Page Multi-Specialty Medical Clinic"
        description="Mayo Clinic & Practo-inspired clinic portal featuring specialist directory with video teleconsult & live slots, preventive health checkup packages, cashless insurance partners, appointment booking, and EHR Admin."
        keywords="medical clinic website, doctor appointment booking, practo inspired ui, health checkup packages"
      />
      <HealthLayout>
        <Routes>
          <Route index element={<HealthHome />} />
          <Route path="doctors" element={<HealthDoctors />} />
          <Route path="packages" element={<HealthPackages />} />
          <Route path="book" element={<HealthBook />} />
          <Route path="*" element={<Navigate to="/demos/medical-clinic" replace />} />
        </Routes>
      </HealthLayout>
    </>
  );
};

export default MedicalClinicDemo;
