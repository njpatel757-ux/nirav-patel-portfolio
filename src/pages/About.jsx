import { motion } from 'framer-motion';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import { skills, experience } from '../data/skills';
import { FaCode, FaBriefcase, FaGraduationCap } from 'react-icons/fa';

const About = () => {
  return (
    <>
      <SEO
        title="About Me - Nirav Patel | Full Stack Developer"
        description="Learn about my journey as a Full Stack Developer with 4+ years of experience in React, Node.js, and modern web technologies."
      />

      <section className="relative pt-32 pb-20 bg-[#09090B] overflow-x-clip">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_-10%,rgba(255,255,255,0.07),transparent_70%)]" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] mb-6">
              <FaGraduationCap className="text-zinc-400 text-xs" />
              <span className="text-xs font-medium text-zinc-300 tracking-wide">My Journey</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] mb-5 text-white">
              About{' '}
              <span className="bg-gradient-to-b from-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                Me
              </span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Passionate developer crafting digital experiences that make a difference
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] shadow-2xl shadow-black/40">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt="Nirav Patel"
                  className="w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/40 via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="text-3xl font-semibold tracking-tight mb-6 text-white">
                Hi, I&apos;m Nirav Patel
              </h2>
              <div className="space-y-4 text-zinc-400 leading-relaxed text-base">
                <p>
                  I&apos;m a Full Stack Developer with over 4 years of experience building modern web applications.
                  My journey in web development started with a curiosity about how websites work, and it has
                  evolved into a passion for creating seamless digital experiences.
                </p>
                <p>
                  I specialize in React and Node.js, helping businesses transform their ideas into scalable,
                  user-friendly applications. From responsive websites to complex SaaS platforms, I&apos;ve worked
                  on diverse projects that have helped clients achieve their business goals.
                </p>
                <p>
                  When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open-source
                  projects, or sharing my knowledge through technical blogs. I believe in continuous learning
                  and staying updated with the latest industry trends.
                </p>
                <p className="text-zinc-200 font-medium">
                  Currently available for freelance projects and always excited to work on challenging problems
                  that make a real impact.
                </p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-[#0C0C0F] border-t border-white/[0.06]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] mb-6">
              <FaCode className="text-zinc-400 text-xs" />
              <span className="text-xs font-medium text-zinc-300 tracking-wide">Tech Stack</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3 text-white">
              Technical Skills
            </h2>
            <p className="text-zinc-400">Technologies and tools I work with</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="bg-[#111114] p-7 rounded-2xl border border-white/[0.08] hover:border-white/[0.18] transition-colors duration-300"
              >
                <h3 className="text-lg font-semibold mb-6 capitalize text-white">{category}</h3>
                <div className="space-y-4">
                  {skillList.map((skill, idx) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-zinc-200">{skill.name}</span>
                        <span className="text-xs font-mono text-zinc-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-white/[0.06] rounded-full h-1.5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{ duration: 0.9, delay: 0.1 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-zinc-500 to-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-[#09090B] border-t border-white/[0.06]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] mb-6">
              <FaBriefcase className="text-zinc-400 text-xs" />
              <span className="text-xs font-medium text-zinc-300 tracking-wide">Experience</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3 text-white">
              Work Experience
            </h2>
            <p className="text-zinc-400">My professional journey</p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {experience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -3 }}
                className="bg-[#111114] p-8 rounded-2xl border border-white/[0.08] hover:border-white/[0.18] transition-colors duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1 text-white">{job.title}</h3>
                    <p className="text-zinc-300 font-medium">{job.company}</p>
                  </div>
                  <div className="text-zinc-400 mt-2 md:mt-0 md:text-right text-sm">
                    <p>{job.location}</p>
                    <p className="text-zinc-500 font-mono text-xs mt-0.5">{job.period}</p>
                  </div>
                </div>

                <p className="text-zinc-400 mb-5 text-sm leading-relaxed">{job.description}</p>

                <div>
                  <p className="font-medium text-xs uppercase tracking-[0.12em] text-zinc-500 mb-3">
                    Key Achievements
                  </p>
                  <ul className="space-y-2">
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mt-2 flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default About;
