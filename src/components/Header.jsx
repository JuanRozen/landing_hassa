import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Header.css';

const sections = [
  { id: 'hero', label: 'Inicio' },
  { id: 'about', label: 'Nosotros' },
  { id: 'products', label: 'Productos' },
  { id: 'services', label: 'Servicios' },
  { id: 'clients', label: 'Clientes' },
  { id: 'contact', label: 'Contacto' }
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
      let current = 'hero';
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          current = s.id; break;
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <div className="brand" onClick={() => scrollTo('hero')}>
          <span className="brand-mark">●</span>
          <span className="brand-name">HASSA</span>
        </div>

        <nav className={`nav ${mobileOpen ? 'open' : ''}`}>
          {sections.map((s) => (
            <button
              key={s.id}
              className={`nav-link ${active === s.id ? 'active' : ''}`}
              onClick={() => scrollTo(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <button className="menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle Menu">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <motion.div
        className="header-underline"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </header>
  );
};

export default Header;
