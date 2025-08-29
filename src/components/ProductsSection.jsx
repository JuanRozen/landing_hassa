import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './ProductsSection.css';

const items = Array.from({ length: 9 }).map((_, i) => ({
  title: `Producto ${i + 1}`,
  description: 'Breve descripción del producto en una o dos líneas.',
  color: ['#1DB954', '#18a045', '#0e8d3f'][i % 3]
}));

const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6, staggerChildren: 0.08 } } };
  const card = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

  return (
    <section className="products-section section" id="products" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="products-header">
          <h2 className="section-title">Productos</h2>
          <p className="section-subtitle">Catálogo de productos. Cada tarjeta admite imagen, título y descripción.</p>
        </motion.div>

        <motion.div variants={container} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="products-grid">
          {items.map((p, i) => (
            <motion.div
              key={i}
              variants={card}
              className="product-card"
              whileHover={{ y: -8, rotate: 0.25, boxShadow: '0 18px 46px rgba(0,0,0,0.18)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            >
              <motion.div
                className="card-image"
                style={{ background: `linear-gradient(135deg, ${p.color}, #18a045)` }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.25 }}
              >
                <div className="image-placeholder">IMG</div>
              </motion.div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
