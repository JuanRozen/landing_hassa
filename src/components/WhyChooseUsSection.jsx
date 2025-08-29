import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, Star, Zap, Shield, Clock, Heart } from 'lucide-react';
import './WhyChooseUsSection.css';

const WhyChooseUsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const benefits = [
    { icon: <CheckCircle size={32} />, title: "100% Nacional", description: "Productos fabricados en Argentina con materiales de primera calidad" },
    { icon: <Shield size={32} />, title: "Material Virgen", description: "Utilizamos materiales vírgenes para garantizar máxima durabilidad" },
    { icon: <Zap size={32} />, title: "Mayor Resistencia", description: "Diseño optimizado para soportar el uso intensivo urbano" },
    { icon: <Clock size={32} />, title: "Bajo Mantenimiento", description: "Productos diseñados para requerir mínima intervención" },
    { icon: <Star size={32} />, title: "Color a Elección", description: "Personalización completa con la gama de colores que necesites" },
    { icon: <Heart size={32} />, title: "Rotomoldeo", description: "Proceso de fabricación que garantiza uniformidad y calidad" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8, staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="why-choose-section" id="why-choose" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="why-choose-header"
        >
          <h2 className="section-title">¿Por qué elegir HASSA?</h2>
          <p className="section-subtitle">
            Calidad superior, durabilidad y servicio especializado para la higiene urbana.
          </p>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} className="benefits-grid">
          {benefits.map((benefit, index) => (
            <motion.div key={index} variants={itemVariants} className="benefit-card" whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}>
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
