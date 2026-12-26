import { Routes, Route, Navigate } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import GlobalPathLayout from './globalpath/GlobalPathLayout';
import GlobalPathHome from './globalpath/GlobalPathHome';
import GlobalPathDestinations from './globalpath/GlobalPathDestinations';
import GlobalPathEligibility from './globalpath/GlobalPathEligibility';
import GlobalPathCoaching from './globalpath/GlobalPathCoaching';
import GlobalPathConsult from './globalpath/GlobalPathConsult';

const GlobalPathDemo = () => {
  return (
    <>
      <SEO
        title="GlobalPath Overseas | Study Abroad & Immigration Consultancy"
        description="Complete multi-page study abroad & immigration platform inspired by IDP & Leverage Edu featuring 6 country guides, interactive IELTS/GPA eligibility matcher, coaching batches, and profile assessment booking."
        keywords="study abroad website react, immigration consultancy ui, ielts eligibility checker, overseas education ahmedabad"
      />
      <GlobalPathLayout>
        <Routes>
          <Route index element={<GlobalPathHome />} />
          <Route path="destinations" element={<GlobalPathDestinations />} />
          <Route path="eligibility" element={<GlobalPathEligibility />} />
          <Route path="coaching" element={<GlobalPathCoaching />} />
          <Route path="consult" element={<GlobalPathConsult />} />
          <Route path="*" element={<Navigate to="/demos/globalpath-overseas" replace />} />
        </Routes>
      </GlobalPathLayout>
    </>
  );
};

export default GlobalPathDemo;
