# 🚀 Instrucciones de Personalización - Landing Page HASSA

## 📋 Información Importante

Esta landing page está completamente funcional y lista para usar. Todos los textos están configurados como placeholders con la información real de HASSA que proporcionaste.

## 🎯 Datos Ya Incluidos

### Información de Contacto
- ✅ **Dirección**: Tabaré 1760, Nueva Pompeya, CABA
- ✅ **Email**: info@hassa.com.ar
- ✅ **Teléfono**: [Placeholder - agregar número real]

### Productos y Servicios
- ✅ **Contenedor 3.200 Litros** - Producto estrella
- ✅ **Fabricación por Rotomoldeo**
- ✅ **Color a Elección**
- ✅ **Mantenimiento General**
- ✅ **Instalación y Distribución**
- ✅ **Material Virgen**

### Ventajas Competitivas
- ✅ **100% Nacional**
- ✅ **Matrices Propias**
- ✅ **2.000+ Contenedores en vía pública**
- ✅ **ESCASA Reposición por destrucción**
- ✅ **Bajo Mantenimiento**

## 🔧 Personalizaciones Pendientes

### 1. Número de Teléfono
**Archivo**: `src/components/ContactSection.jsx` y `src/components/Footer.jsx`
**Líneas**: Buscar `+54 11 [Número de teléfono]`
**Acción**: Reemplazar con el número real

### 2. Logos de Clientes (Opcional)
**Archivo**: Puedes agregar una sección de clientes en `src/components/ServicesSection.jsx`
**Acción**: Agregar logos de clientes principales si los tienes

### 3. Imágenes de Productos (Opcional)
**Archivo**: `src/components/HeroSection.jsx` y `src/components/ServicesSection.jsx`
**Acción**: Agregar imágenes reales de los contenedores

## 🎨 Personalización de Colores

### Cambiar Paleta de Colores
**Archivo**: `src/index.css`
**Líneas**: 15-22
```css
:root {
  --primary-green: #1DB954;    /* Verde principal */
  --primary-black: #000000;    /* Negro */
  --primary-gray: #f5f5f5;     /* Gris claro */
  --secondary-gray: #a0a0a0;   /* Gris medio */
  --white: #ffffff;            /* Blanco */
}
```

## 📱 Responsive Design

La landing page está completamente optimizada para:
- ✅ **Desktop** (1200px+)
- ✅ **Tablet** (768px - 1199px)
- ✅ **Mobile** (480px - 767px)
- ✅ **Mobile pequeño** (< 480px)

## 🚀 Cómo Ejecutar

1. **Instalar dependencias**:
```bash
npm install
```

2. **Ejecutar en desarrollo**:
```bash
npm run dev
```

3. **Abrir navegador**: `http://localhost:5173`

4. **Build para producción**:
```bash
npm run build
```

## 📁 Estructura de Archivos

```
src/
├── components/           # Componentes de la landing page
│   ├── HeroSection/     # Sección principal
│   ├── AboutSection/    # Sobre nosotros
│   ├── ServicesSection/ # Productos y servicios
│   ├── WhyChooseUsSection/ # Ventajas competitivas
│   ├── ContactSection/  # Formulario de contacto
│   └── Footer/          # Pie de página
├── App.jsx              # Componente principal
├── App.css              # Estilos globales
├── main.jsx             # Punto de entrada
└── index.css            # Variables CSS y estilos base
```

## 🎯 Características Implementadas

### Animaciones
- ✅ **Framer Motion** para animaciones suaves
- ✅ **Scroll animations** con `useInView`
- ✅ **Hover effects** en botones y tarjetas
- ✅ **Stagger animations** para listas

### Funcionalidades
- ✅ **Formulario de contacto** funcional
- ✅ **Scroll suave** entre secciones
- ✅ **Botón "Volver arriba"** flotante
- ✅ **Navegación por anclas** (#hero, #about, etc.)

### SEO y Accesibilidad
- ✅ **Meta tags** optimizados
- ✅ **Títulos semánticos** (h1, h2, h3)
- ✅ **Alt text** para imágenes
- ✅ **Contraste de colores** adecuado

## 🔍 Próximos Pasos Recomendados

1. **Agregar número de teléfono real**
2. **Subir a hosting** (Vercel, Netlify, etc.)
3. **Configurar dominio** personalizado
4. **Agregar Google Analytics** (opcional)
5. **Configurar formulario de contacto** con backend real

## 📞 Soporte

Si necesitas ayuda con:
- Personalización de colores
- Agregar nuevas secciones
- Configuración de hosting
- Optimización de rendimiento

Contacta al desarrollador con los detalles específicos de tu solicitud.

---

**¡La landing page está lista para usar! 🎉**
