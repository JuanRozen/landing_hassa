import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="footer-section"
          >
            <h3>HASSA</h3>
            <p>
              Especialistas en contenedores de recolección e higiene urbana. 
              Productos nacionales de alta calidad con más de 2.000 contenedores 
              en vía pública.
            </p>
            <div className="footer-contact">
              <div className="contact-item">
                <MapPin size={16} />
                <span>Tabaré 1760, Nueva Pompeya, CABA</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>info@hassa.com.ar</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+54 11 [Número de teléfono]</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="footer-section"
          >
            <h4>Productos</h4>
            <ul>
              <li><a href="#services">Contenedor 3.200 Litros</a></li>
              <li><a href="#services">Contenedores Urbanos</a></li>
              <li><a href="#services">Fabricación por Rotomoldeo</a></li>
              <li><a href="#services">Color a Elección</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="footer-section"
          >
            <h4>Servicios</h4>
            <ul>
              <li><a href="#services">Venta e Instalación</a></li>
              <li><a href="#services">Mantenimiento General</a></li>
              <li><a href="#services">Reparación en Talleres</a></li>
              <li><a href="#services">Servicio en Vía Pública</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="footer-section"
          >
            <h4>Empresa</h4>
            <ul>
              <li><a href="#about">Sobre Nosotros</a></li>
              <li><a href="#why-choose">Por qué Elegirnos</a></li>
              <li><a href="#contact">Contacto</a></li>
              <li><a href="#services">Cotización</a></li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="footer-bottom"
        >
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} HASSA. Todos los derechos reservados.</p>
            <div className="footer-links">
              <a href="#privacy">Política de Privacidad</a>
              <a href="#terms">Términos de Servicio</a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        className="scroll-to-top"
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  );
};

export default Footer;
