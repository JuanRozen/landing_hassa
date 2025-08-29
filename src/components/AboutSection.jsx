import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, MapPin, Users, Award } from 'lucide-react';
import './AboutSection.css';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const features = [
    {
      icon: <Building2 size={32} />,
      title: "Matrices Propias",
      description: "Fabricación nacional con tecnología de vanguardia"
    },
    {
      icon: <MapPin size={32} />,
      title: "Ubicación Estratégica",
      description: "Tabaré 1760, Nueva Pompeya, CABA"
    },
    {
      icon: <Users size={32} />,
      title: "Experiencia Comprobada",
      description: "Más de 2.000 contenedores en vía pública"
    },
    {
      icon: <Award size={32} />,
      title: "Calidad Garantizada",
      description: "Productos con escasa reposición por destrucción"
    }
  ];

  return (
    <section className="about-section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="about-content"
        >
          <motion.div variants={itemVariants} className="about-text">
            <h2 className="section-title">Sobre HASSA</h2>
            <p className="section-subtitle">
              Somos una empresa especializada en la venta y servicio de mantenimiento 
              de contenedores de recolección e higiene urbana, operando tanto en vía 
              pública como en nuestros talleres especializados.
            </p>
            
            <div className="about-description">
              <p>
                Con años de experiencia en el sector, nos hemos convertido en referentes 
                de la industria gracias a nuestro compromiso con la calidad, la innovación 
                y el servicio al cliente. Nuestros productos son 100% nacionales, fabricados 
                con material virgen de la más alta calidad.
              </p>
              
              <p>
                Nuestra sede ubicada en Tabaré 1760, Nueva Pompeya, CABA, nos permite 
                brindar un servicio eficiente y personalizado a todos nuestros clientes 
                en la Ciudad Autónoma de Buenos Aires y alrededores.
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="about-features">
            <div className="features-grid">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="feature-card"
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                >
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
