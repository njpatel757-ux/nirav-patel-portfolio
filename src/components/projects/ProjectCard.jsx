import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import Tilt3DCard from '../common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Tilt3DCard
        maxTilt={8}
        glareColor="rgba(212, 175, 55, 0.16)"
        className="h-full rounded-2xl"
      >
        <div className="h-full flex flex-col bg-[#101627]/90 border border-indigo-200/[0.11] hover:border-amber-300/35 rounded-2xl overflow-hidden transition-all duration-300 shadow-xl shadow-black/30 group">
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            decoding="async"
            width="800"
            height="600"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent opacity-80 z-10" />

          <div className="absolute bottom-4 right-4 z-30 flex gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
            {project.demoUrl && (
              <Link
                to={project.demoUrl}
                aria-label="View live demo"
                className="p-2.5 bg-[#09090B]/85 backdrop-blur-md border border-white/20 text-white rounded-lg hover:bg-white hover:text-[#09090B] transition-colors"
              >
                <FaExternalLinkAlt className="w-3.5 h-3.5" />
              </Link>
            )}
            <a
              href={project.githubUrl && project.githubUrl !== '#' ? project.githubUrl : siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View GitHub repository"
              className="p-2.5 bg-[#09090B]/85 backdrop-blur-md border border-white/20 text-white rounded-lg hover:bg-white hover:text-[#09090B] transition-colors"
            >
              <FaGithub className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-grow relative z-30">
          <span className="text-[11px] text-amber-300 font-semibold uppercase tracking-[0.15em] mb-2">
            {project.category}
          </span>

          <h3 className="text-xl font-semibold text-white mb-2.5">{project.title}</h3>

          <p className="text-zinc-400 text-sm leading-relaxed mb-5 flex-grow">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-white/[0.04] border border-white/[0.08] text-zinc-300 rounded-md text-xs"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-300/25 text-amber-200 text-sm font-semibold hover:bg-gradient-to-r hover:from-amber-300 hover:to-amber-400 hover:text-[#090C15] hover:border-amber-300 transition-all group/btn"
          >
            View Case Study
            <FaArrowRight className="text-xs transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
        </div>
      </Tilt3DCard>
    </motion.div>
  );
};

export default ProjectCard;
