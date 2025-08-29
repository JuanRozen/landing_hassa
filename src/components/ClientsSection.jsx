import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './ClientsSection.css';

const items = Array.from({ length: 6 }).map((_, i) => ({ title: `Cliente ${i + 1}`, color: ['#1DB954', '#18a045', '#0e8d3f'][i % 3] }));

const ClientsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6, staggerChildren: 0.08 } } };
  const card = { hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } } };

  return (
    <section className="clients-section section" id="clients" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="clients-header">
          <h2 className="section-title">Principales Clientes</h2>
          <p className="section-subtitle">Logos de clientes (placeholders). Reemplazar por logos reales.</p>
        </motion.div>

        <motion.div variants={container} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="clients-grid">
          {items.map((c, i) => (
            <motion.div key={i} variants={card} className="client-card" whileHover={{ y: -6, scale: 1.02 }}>
              <motion.div className="client-logo" style={{ background: `linear-gradient(135deg, ${c.color}, #18a045)` }} whileHover={{ scale: 1.03 }} transition={{ duration: 0.25 }}>
                <span className="client-text">LOGO</span>
              </motion.div>
              <h3>{c.title}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsSection;
