import { Routes, Route, Navigate } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import SunVoltLayout from './sunvolt/SunVoltLayout';
import SunVoltHome from './sunvolt/SunVoltHome';
import SunVoltCalculator from './sunvolt/SunVoltCalculator';
import SunVoltProjects from './sunvolt/SunVoltProjects';
import SunVoltPackages from './sunvolt/SunVoltPackages';
import SunVoltSurvey from './sunvolt/SunVoltSurvey';

const SunVoltDemo = () => {
  return (
    <>
      <SEO
        title="SunVolt Energy | Solar & Renewable Energy EPC (Sunrun / Tata Power Solar Style)"
        description="Complete multi-page solar EPC website featuring a PM Surya Ghar subsidy & ROI calculator, residential & commercial solar kit comparison, completed installations gallery, and free rooftop site survey booking."
        keywords="solar epc website react, pm surya ghar subsidy calculator, rooftop solar ahmedabad, solar roi calculator, renewable energy web app"
      />
      <SunVoltLayout>
        <Routes>
          <Route index element={<SunVoltHome />} />
          <Route path="calculator" element={<SunVoltCalculator />} />
          <Route path="projects" element={<SunVoltProjects />} />
          <Route path="packages" element={<SunVoltPackages />} />
          <Route path="survey" element={<SunVoltSurvey />} />
          <Route path="*" element={<Navigate to="/demos/sunvolt-solar" replace />} />
        </Routes>
      </SunVoltLayout>
    </>
  );
};

export default SunVoltDemo;
