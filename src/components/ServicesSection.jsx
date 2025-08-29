import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './ServicesSection.css';

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    { title: 'Instalación Profesional', description: 'Montaje seguro y eficiente de contenedores en vía pública.', imgAlt: 'Instalación', color: '#1DB954' },
    { title: 'Mantenimiento General', description: 'Mantenimiento preventivo y correctivo en talleres y en calle.', imgAlt: 'Mantenimiento', color: '#13a34a' },
    { title: 'Reparación en Sitio', description: 'Intervenciones rápidas para minimizar tiempos fuera de servicio.', imgAlt: 'Reparación', color: '#0e8d3f' }
  ];

  const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6, staggerChildren: 0.12 } } };
  const card = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

  return (
    <section className="services-section section" id="services" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="services-header">
          <h2 className="section-title">Servicios</h2>
          <p className="section-subtitle">Cobertura integral para asegurar continuidad, seguridad y durabilidad.</p>
        </motion.div>

        <motion.div variants={container} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="services-grid">
          {services.map((s, i) => (
            <motion.div
              key={i}
              variants={card}
              className="service-card"
              whileHover={{ y: -8, rotate: -0.25, boxShadow: '0 18px 46px rgba(0,0,0,0.18)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            >
              <motion.div className="card-image" style={{ background: `linear-gradient(135deg, ${s.color}, #18a045)` }} whileHover={{ scale: 1.03 }} transition={{ duration: 0.25 }}>
                <div className="image-placeholder">IMG</div>
              </motion.div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
