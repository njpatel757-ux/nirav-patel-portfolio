import { motion } from 'framer-motion';

export const ScreenshotGallery = ({ images, layout = 'staggered' }) => {
  const layouts = {
    staggered: 'grid md:grid-cols-2 gap-8',
    collage: 'grid grid-cols-12 gap-4',
    overlapping: 'relative h-[600px]'
  };

  if (layout === 'overlapping') {
    return (
      <div className={layouts[layout]}>
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="absolute rounded-xl shadow-2xl overflow-hidden"
            style={{
              top: `${i * 60}px`,
              left: `${i * 40}px`,
              zIndex: images.length - i,
              width: '70%'
            }}
          >
            <img src={img.src} alt={img.alt} className="w-full" loading="lazy" />
          </motion.div>
        ))}
      </div>
    );
  }

  if (layout === 'collage') {
    return (
      <div className={layouts[layout]}>
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className={`${i === 0 ? 'col-span-7 row-span-2' : i === 1 ? 'col-span-5' : 'col-span-5'} rounded-xl shadow-xl overflow-hidden`}
          >
            <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className={layouts[layout]}>
      {images.map((img, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2 }}
          className={`rounded-xl shadow-xl overflow-hidden ${i % 2 === 0 ? 'mt-0' : 'mt-12'}`}
        >
          <img src={img.src} alt={img.alt} className="w-full" loading="lazy" />
        </motion.div>
      ))}
    </div>
  );
};
