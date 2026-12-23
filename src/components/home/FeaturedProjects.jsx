import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';
import Tilt3DCard from '../common/Tilt3DCard';
import { projects } from '../../data/projects';

const FeaturedProjects = () => {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section className="section-padding bg-[#0D1220] relative overflow-x-clip border-t border-indigo-200/[0.08]">
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px overflow-hidden">
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-amber-300/55 to-transparent animate-beam" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-300/25 bg-indigo-500/10 mb-6">
            <FaCode className="text-amber-300 text-xs" />
            <span className="text-xs font-medium text-indigo-100 tracking-wide">Featured Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] mb-4 text-white">
            Crafted with{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Precision
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            Real-world projects that solve real problems. Each one built with modern tech and best practices.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: index * 0.09, duration: 0.55 }}
              whileHover={{ y: -7 }}
              className="h-full"
            >
              <Tilt3DCard maxTilt={8} glareColor="rgba(212, 175, 55, 0.16)" className="h-full rounded-2xl">
                <SpotlightCard className="h-full group shadow-xl shadow-black/35">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101627] via-transparent to-transparent opacity-90 z-10" />

                  <div className="absolute bottom-4 right-4 z-30 flex gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
                    {project.demoUrl && (
                      <Link
                        to={project.demoUrl}
                        aria-label={`Live demo of ${project.title}`}
                        className="p-2.5 bg-[#090C15]/85 backdrop-blur-md border border-amber-300/30 rounded-lg text-amber-200 hover:bg-amber-300 hover:text-[#090C15] transition-colors"
                      >
                        <FaExternalLinkAlt className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    {project.githubUrl && project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Source code of ${project.title}`}
                        className="p-2.5 bg-[#090C15]/85 backdrop-blur-md border border-indigo-300/30 rounded-lg text-indigo-200 hover:bg-indigo-400 hover:text-[#090C15] transition-colors"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow relative z-30">
                  <span className="text-[11px] text-amber-300 font-semibold uppercase tracking-[0.15em]">
                    {project.category}
                  </span>

                  <h3 className="text-lg font-semibold mb-2.5 mt-2 text-white group-hover:text-amber-100 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 mb-5 text-sm leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-indigo-500/[0.08] border border-indigo-200/[0.12] rounded-md text-[11px] text-indigo-100/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-amber-200 hover:text-amber-100 font-medium text-sm group/btn"
                  >
                    View Case Study
                    <FaArrowRight className="text-xs transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
                </SpotlightCard>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 text-[#090C15] font-semibold text-sm rounded-xl hover:brightness-105 transition-all shadow-[0_10px_28px_-8px_rgba(212,175,55,0.45)]"
          >
            View All Projects
            <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedProjects;
