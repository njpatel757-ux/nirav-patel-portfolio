import { Routes, Route, Navigate } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import VeloceLayout from './veloce/VeloceLayout';
import VeloceHome from './veloce/VeloceHome';
import VelocePlayground from './veloce/VelocePlayground';
import VeloceSolutions from './veloce/VeloceSolutions';
import VeloceDocs from './veloce/VeloceDocs';
import VelocePricing from './veloce/VelocePricing';

const VeloceAIDemo = () => {
  return (
    <>
      <SEO
        title="Veloce AI | Production Agent Operating System"
        description="Minimalist multi-page AI SaaS platform inspired by Linear, Vercel & Anthropic featuring an interactive Workflow Playground, Customer Case Studies, API Docs with code copy, Pricing, FAQ, and Technical Audit booking."
        keywords="ai saas platform, agent workflow playground, api docs ui, linear inspired design, react multi page app"
      />
      <VeloceLayout>
        <Routes>
          <Route index element={<VeloceHome />} />
          <Route path="playground" element={<VelocePlayground />} />
          <Route path="solutions" element={<VeloceSolutions />} />
          <Route path="docs" element={<VeloceDocs />} />
          <Route path="pricing" element={<VelocePricing />} />
          <Route path="*" element={<Navigate to="/demos/veloce-ai" replace />} />
        </Routes>
      </VeloceLayout>
    </>
  );
};

export default VeloceAIDemo;
