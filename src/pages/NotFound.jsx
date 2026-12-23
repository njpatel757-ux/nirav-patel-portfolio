import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaFolderOpen } from 'react-icons/fa';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';

const NotFound = () => {
  return (
    <>
      <SEO
        title="Page Not Found (404)"
        description="The page you are looking for does not exist."
      />
      <section className="min-h-[80vh] flex items-center justify-center pt-24 pb-16 bg-[#09090B]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-xl mx-auto"
          >
            <p className="text-7xl md:text-9xl font-semibold tracking-tight gradient-text mb-4">404</p>
            <h1 className="text-3xl md:text-4xl font-semibold text-white mb-4">Page Not Found</h1>
            <p className="text-zinc-400 mb-8 text-base md:text-lg">
              Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#09090B] rounded-xl font-medium text-sm hover:bg-zinc-200 transition-colors"
              >
                <FaHome className="w-4 h-4" />
                Back to Home
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/[0.04] border border-white/[0.12] text-white rounded-xl font-medium text-sm hover:bg-white/[0.08] transition-colors"
              >
                <FaFolderOpen className="w-4 h-4" />
                View Projects
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
};

export default NotFound;
