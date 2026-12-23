import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaUserMd, FaCalendarAlt, FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Button from '../../components/common/Button';
import AppointmentForm from '../../components/common/AppointmentForm';
import { DeviceMockup } from '../../components/common/DeviceMockup';
import { BackgroundShapes } from '../../components/common/BackgroundShapes';
import { siteConfig } from '../../config/siteConfig';

const MedicalClinic = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80',
    'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&q=80',
    'https://images.unsplash.com/photo-1519494140681-03a30ae7f36e?w=1200&q=80',
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1200&q=80'
  ];

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);
  const doctors = [
    { id: 1, name: 'Dr. Priya Sharma', specialty: 'Cardiologist', experience: '15 years', image: 'https://randomuser.me/api/portraits/women/44.jpg', rating: 4.9 },
    { id: 2, name: 'Dr. Rajesh Kumar', specialty: 'Orthopedic', experience: '12 years', image: 'https://randomuser.me/api/portraits/men/32.jpg', rating: 4.8 },
    { id: 3, name: 'Dr. Anita Desai', specialty: 'Pediatrician', experience: '10 years', image: 'https://randomuser.me/api/portraits/women/68.jpg', rating: 4.9 }
  ];

  const services = [
    { title: 'General Consultation', price: '₹500', duration: '30 min' },
    { title: 'Cardiology', price: '₹1,200', duration: '45 min' },
    { title: 'Orthopedic', price: '₹1,000', duration: '40 min' },
    { title: 'Pediatrics', price: '₹800', duration: '30 min' }
  ];

  return (
    <>
      <SEO 
        title="HealthCare Plus Clinic - Case Study | Nirav Patel"
        description="Medical clinic website with doctor profiles, appointment booking system. Built with React and Tailwind CSS."
      />

      {/* UNIQUE LAYOUT 2: Responsive Sidebar Navigation with Content Cards */}
      <div className="flex flex-col lg:flex-row min-h-screen pt-16 md:pt-20">
        {/* Left Sidebar - Fixed on Desktop, Stacked on Mobile/Tablet */}
        <aside className="w-full lg:w-80 bg-gradient-to-b from-blue-600 to-blue-800 text-white p-6 sm:p-8 lg:fixed lg:top-20 lg:h-[calc(100vh-5rem)] lg:overflow-y-auto z-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 lg:mb-8 transition-all">
            <FaArrowLeft /> Back to Projects
          </Link>
          
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-4">Healthcare Platform</span>
            <h1 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">HealthCare Plus Clinic</h1>
            <p className="text-white/90 mb-6 text-sm leading-relaxed">
              Comprehensive medical clinic website with doctor profiles, appointment booking, and patient portal.
            </p>
            
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 mb-8">
              <Link to="/demos/medical-clinic" className="w-full">
                <button type="button" className="w-full px-6 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                  <FaExternalLinkAlt /> Live Demo
                </button>
              </Link>
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="w-full">
                <button type="button" className="w-full px-6 py-3 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 rounded-lg font-bold transition-all flex items-center justify-center gap-2">
                  <FaGithub /> View Code
                </button>
              </a>
            </div>
            
            <div className="space-y-2">
              <p className="text-xs font-semibold text-white/60 uppercase tracking-wide mb-3">Tech Stack</p>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {['React', 'Tailwind CSS', 'Calendar API', 'Form Validation'].map(tag => (
                  <div key={tag} className="px-3 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm border border-white/20">
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </aside>
        
        {/* Main Content - Offset for sidebar on desktop */}
        <div className="lg:ml-80 flex-1 bg-gray-50 dark:bg-gray-900">
          <div className="p-6 sm:p-8 lg:p-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {galleryImages.map((img, i) => (
                  <div key={i} onClick={() => openLightbox(i)} className="relative overflow-hidden rounded-xl cursor-pointer group">
                    <img src={img} alt={`Clinic ${i + 1}`} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white font-semibold">View Full Size</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold mb-4">The Challenge</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  HealthCare Plus, a multi-specialty clinic, struggled with appointment management. They received 80+ daily calls for bookings, leading to scheduling conflicts and 25% missed appointments.
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  Patients couldn't view doctor profiles or available time slots, causing frustration and lost business.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold mb-4">The Solution</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Developed a comprehensive clinic website with detailed doctor profiles, online appointment booking calendar, and automated confirmation system.
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  Integrated patient portal for medical history access and prescription downloads, improving patient experience.
                </p>
              </motion.div>
            </div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: 'Doctor Profiles', desc: 'Detailed profiles with specializations and experience' },
                  { title: 'Appointment Booking', desc: 'Real-time calendar with available slots' },
                  { title: 'Patient Portal', desc: 'Access medical records and prescriptions' },
                  { title: 'Service Catalog', desc: 'Complete list of treatments and pricing' },
                  { title: 'Emergency Contact', desc: 'Quick access to emergency services' },
                  { title: 'Insurance Info', desc: 'Accepted insurance providers listed' }
                ].map((feature, i) => (
                  <div key={i} className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                    <h3 className="font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <section className="section-padding bg-gray-50 dark:bg-gray-800/50 lg:ml-80">
        <Container>
          <h2 className="text-3xl font-bold mb-8 text-center">Our Doctors</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {doctors.map((doctor, i) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg text-center"
              >
                <img src={doctor.image} alt={doctor.name} className="w-32 h-32 rounded-full mx-auto mt-6 mb-4 object-cover" />
                <h3 className="font-bold text-xl mb-1">{doctor.name}</h3>
                <p className="text-blue-600 dark:text-blue-400 mb-2">{doctor.specialty}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{doctor.experience} Experience</p>
                <div className="flex items-center justify-center gap-1 mb-4">
                  <FaStar className="text-yellow-500" />
                  <span className="font-semibold">{doctor.rating}</span>
                </div>
                <div className="p-4 border-t dark:border-gray-700">
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => document.getElementById('book-appointment')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Book Appointment
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding lg:ml-80">
        <Container>
          <h2 className="text-3xl font-bold mb-8 text-center">Services & Pricing</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg text-center"
              >
                <h3 className="font-bold mb-3">{service.title}</h3>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">{service.price}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{service.duration}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section id="book-appointment" className="section-padding lg:ml-80">
        <Container>
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Book an Appointment</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
              <AppointmentForm doctors={doctors} />
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-blue-600 text-white lg:ml-80">
        <Container>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">65%</h3>
              <p>Reduction in Phone Calls</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">80%</h3>
              <p>Fewer Missed Appointments</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">92%</h3>
              <p>Patient Satisfaction Rate</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding lg:ml-80">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Need a Healthcare Website?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Let's build a professional medical website that improves patient experience and streamlines operations.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">Start Your Project</Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightboxOpen(false)} className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
            <button onClick={() => setLightboxOpen(false)} className="absolute top-4 right-4 text-white text-4xl hover:text-blue-500 transition-colors z-10">×</button>
            <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 text-white text-6xl hover:text-blue-500 transition-colors z-10">‹</button>
            <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 text-white text-6xl hover:text-blue-500 transition-colors z-10">›</button>
            <motion.img key={currentImageIndex} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} src={galleryImages[currentImageIndex]} alt={`Gallery ${currentImageIndex + 1}`} className="max-w-full max-h-[90vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">{currentImageIndex + 1} / {galleryImages.length}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MedicalClinic;
