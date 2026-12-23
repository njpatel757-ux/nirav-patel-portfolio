import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaDatabase, FaAws, FaDocker, FaGitAlt } from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiPostgresql, SiTypescript, SiNextdotjs, SiExpress } from 'react-icons/si';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';

const TechMastery = () => {
  const skills = [
    { name: 'React.js', icon: FaReact, level: 95, category: 'Frontend', color: '#61DAFB' },
    { name: 'Node.js', icon: FaNodeJs, level: 90, category: 'Backend', color: '#68A063' },
    { name: 'TypeScript', icon: SiTypescript, level: 88, category: 'Language', color: '#60A5FA' },
    { name: 'Next.js', icon: SiNextdotjs, level: 85, category: 'Framework', color: '#E2E8F0' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, level: 92, category: 'Styling', color: '#38BDF8' },
    { name: 'MongoDB', icon: SiMongodb, level: 87, category: 'Database', color: '#4ADE80' },
    { name: 'PostgreSQL', icon: SiPostgresql, level: 83, category: 'Database', color: '#818CF8' },
    { name: 'Express.js', icon: SiExpress, level: 89, category: 'Backend', color: '#FDE68A' },
  ];

  const tools = [
    { icon: FaAws, label: 'AWS Cloud', desc: 'Cloud Infrastructure', color: '#FBBF24' },
    { icon: FaDocker, label: 'Docker', desc: 'Containerization', color: '#38BDF8' },
    { icon: FaGitAlt, label: 'Git/GitHub', desc: 'Version Control', color: '#FB7185' },
    { icon: FaDatabase, label: 'REST APIs', desc: 'API Development', color: '#818CF8' },
  ];

  return (
    <section className="section-padding bg-[#090C15] relative overflow-x-clip border-t border-indigo-200/[0.08]">
      <div className="pointer-events-none absolute right-0 top-1/4 w-96 h-96 rounded-full bg-amber-400/[0.07] blur-[120px]" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-300/25 bg-indigo-500/10 mb-6">
            <FaReact className="text-indigo-300 text-xs" />
            <span className="text-xs font-medium text-indigo-100 tracking-wide">Technical Expertise</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] mb-4 text-white">
            Tech Stack{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Mastery
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            Expertise in modern technologies that power today&apos;s best web applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              whileHover={{ y: -3 }}
            >
              <SpotlightCard className="p-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#090C15]/80 border border-indigo-200/[0.12] flex items-center justify-center flex-shrink-0">
                    <skill.icon className="text-xl" style={{ color: skill.color }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-2">
                      <div className="flex items-baseline gap-2.5">
                        <h3 className="text-sm font-semibold text-white">{skill.name}</h3>
                        <span className="text-[11px] text-slate-400">{skill.category}</span>
                      </div>
                      <span className="text-xs font-mono text-amber-200">{skill.level}%</span>
                    </div>

                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 1, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-gradient-to-r from-indigo-500 via-indigo-300 to-amber-300 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mb-8 text-center">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300/85">
            Tools & Technologies
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tools.map((tech, i) => (
            <motion.div
              key={tech.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -5 }}
            >
              <SpotlightCard className="p-6 text-center h-full">
                <tech.icon className="text-3xl mx-auto mb-3" style={{ color: tech.color }} />
                <p className="text-sm font-semibold text-white mb-1">{tech.label}</p>
                <p className="text-xs text-slate-400">{tech.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TechMastery;
