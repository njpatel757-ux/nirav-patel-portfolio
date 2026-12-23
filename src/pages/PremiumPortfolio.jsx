import { motion } from 'framer-motion';
import PremiumHero from '../components/home/PremiumHero';
import ProjectCarousel from '../components/home/ProjectCarousel';
import SEO from '../components/common/SEO';

const PremiumPortfolio = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <SEO 
        title="Nirav Patel - Senior Full-Stack Developer | React & Node.js Expert"
        description="Premium portfolio showcasing 5+ years of experience in building exceptional web applications. Specialized in React, Node.js, TypeScript, and modern UI/UX design."
        keywords="full-stack developer, react developer, node.js, typescript, ui/ux design, web development, portfolio"
      />

      {/* Hero Section */}
      <PremiumHero />

      {/* Projects Carousel */}
      <div id="projects">
        <ProjectCarousel />
      </div>

      {/* Skills Section */}
      <section className="py-32 px-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Technical Expertise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Mastering the art of modern web development with cutting-edge technologies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Frontend Development',
                skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
                color: 'from-blue-500 to-cyan-500'
              },
              {
                title: 'Backend Development',
                skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL'],
                color: 'from-purple-500 to-pink-500'
              },
              {
                title: 'Tools & DevOps',
                skills: ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD', 'Jest'],
                color: 'from-orange-500 to-red-500'
              }
            ].map((category, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl mb-6 flex items-center justify-center text-white text-2xl font-bold`}>
                  {i + 1}
                </div>
                <h3 className="text-2xl font-bold mb-6">{category.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 + j * 0.1 }}
                      whileHover={{ scale: 1.1 }}
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm font-medium"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 text-center">
            {[
              { number: '5+', label: 'Years Experience' },
              { number: '50+', label: 'Projects Completed' },
              { number: '30+', label: 'Happy Clients' },
              { number: '99%', label: 'Client Satisfaction' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring' }}
              >
                <motion.h3
                  initial={{ scale: 1 }}
                  whileInView={{ scale: [1, 1.2, 1] }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.5, duration: 0.5 }}
                  className="text-6xl md:text-7xl font-bold mb-4"
                >
                  {stat.number}
                </motion.h3>
                <p className="text-xl opacity-90">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              Have a project in mind? Let's create something extraordinary together. 
              I'm always open to discussing new opportunities and collaborations.
            </p>
            <motion.a
              href="mailto:nirav@example.com"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(99, 102, 241, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-12 py-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold text-xl shadow-2xl"
            >
              Start a Conversation
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600 dark:text-gray-400">
            © 2024 Nirav Patel. Crafted with passion and precision.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Built with React, Tailwind CSS, Framer Motion & Three.js
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PremiumPortfolio;
