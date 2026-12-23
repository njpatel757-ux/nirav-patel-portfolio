import { motion } from 'framer-motion';
import { FaGlobe, FaMapMarkerAlt, FaClock, FaUsers } from 'react-icons/fa';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';

const GlobalClients = () => {
  const regions = [
    { region: 'North America', code: 'NA', desc: 'USA & Canada', clients: '12+' },
    { region: 'Europe', code: 'EU', desc: 'UK & EU Countries', clients: '8+' },
    { region: 'Asia Pacific', code: 'AP', desc: 'India & APAC', clients: '10+' },
    { region: 'Middle East', code: 'ME', desc: 'UAE & GCC', clients: '3+' },
    { region: 'Australia', code: 'AU', desc: 'Australia & NZ', clients: '2+' },
    { region: 'Latin America', code: 'LA', desc: 'South America', clients: '1+' },
  ];

  return (
    <section className="section-padding bg-[#0D1220] relative overflow-x-clip border-t border-indigo-200/[0.08]">
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px overflow-hidden">
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-amber-300/60 to-transparent animate-beam" />
      </div>
      <div className="pointer-events-none absolute -left-32 top-1/3 w-80 h-80 rounded-full bg-indigo-500/10 blur-[110px]" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-300/25 bg-indigo-500/10 mb-6">
            <FaGlobe className="text-amber-300 text-xs" />
            <span className="text-xs font-medium text-indigo-100 tracking-wide">Available Worldwide</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] mb-4 text-white">
            Open to{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Global Clients
            </span>
          </h2>

          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            Working with clients across 6 continents • Remote-first • All time zones
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {regions.map((region, i) => (
            <motion.div
              key={region.code}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              whileHover={{ y: -5 }}
            >
              <SpotlightCard className="p-6 h-full">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs font-mono font-semibold tracking-[0.15em] text-amber-200 px-2.5 py-1 bg-amber-400/10 border border-amber-300/25 rounded-md">
                    {region.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-indigo-200/80">
                    <FaUsers className="text-[10px]" />
                    {region.clients}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white mb-1">{region.region}</h3>
                <p className="text-sm text-slate-400">{region.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: FaClock, num: '4+', label: 'Years Experience' },
            { icon: FaMapMarkerAlt, num: '6', label: 'Continents' },
            { icon: FaUsers, num: '35+', label: 'Happy Clients' },
            { icon: FaGlobe, num: '24/7', label: 'Availability' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="text-center p-6 bg-indigo-500/[0.05] border border-indigo-200/[0.1] rounded-xl hover:border-amber-300/30 transition-colors"
            >
              <stat.icon className="text-lg mx-auto mb-3 text-amber-300/90" />
              <h3 className="text-3xl font-semibold tracking-tight text-white mb-1">
                {stat.num}
              </h3>
              <p className="text-[11px] text-slate-400 font-medium tracking-[0.12em] uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default GlobalClients;
