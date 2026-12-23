import { useState } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import ProjectCard from '../components/projects/ProjectCard';
import { projects } from '../data/projects';
import { FaCode } from 'react-icons/fa';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <SEO
        title="Projects - Nirav Patel | Full Stack Developer Portfolio"
        description="Explore my portfolio of web development projects including restaurant websites, medical clinics, e-commerce stores, and SaaS dashboards."
      />

      <section className="relative pt-32 pb-24 bg-[#09090B] min-h-screen overflow-x-clip">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_-10%,rgba(255,255,255,0.07),transparent_70%)]" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] mb-6">
              <FaCode className="text-zinc-400 text-xs" />
              <span className="text-xs font-medium text-zinc-300 tracking-wide">Portfolio</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] mb-5 text-white">
              My{' '}
              <span className="bg-gradient-to-b from-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              A showcase of my best work in web development, from business websites to complex SaaS applications
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  filter === category
                    ? 'bg-white text-[#09090B]'
                    : 'bg-white/[0.03] border border-white/[0.1] text-zinc-300 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-lg text-zinc-400">No projects found in this category.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
};

export default Projects;
