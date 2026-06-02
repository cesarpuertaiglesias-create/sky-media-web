# Sky Media Agency - Sitio Web

Sitio web elegante y luxury para **Sky Media Agency**, agencia estratégica de contenido para Instagram y TikTok.

## ✨ Características

### 🎨 Diseño Premium
- **Colores de Marca**: Naranja/Rojo (#FF6B4A, #FF1A47) + Azul Marino
- **Tema Oscuro**: Fondo profesional que transmite lujo
- **Logo 3D**: Versión recoloreada del logo con gradientes y efectos
- **Animaciones Suaves**: Transiciones fluidas y profesionales
- **Typography**: Poppins en diferentes pesos para jerarquía clara

### 📱 Responsive Design
- Móvil first
- Navbar colapsable en móvil
- Botones flotantes en mobile
- Grid layouts adaptativos
- Touch-friendly targets (mín. 48px)

### 🎯 Secciones
1. **Navbar**: Logo, menú, CTA WhatsApp
2. **Hero**: Título premium, descripción, 2 CTAs principales
3. **Problema**: 4 desafíos identificados con tarjetas animadas
4. **Servicios**: 6 servicios clave en grid
5. **Proceso**: 4 pasos conectados linealmente
6. **Contacto**: Sección final con CTAs grandes + info de contacto
7. **Footer**: Links, redes sociales, branding

### 🔥 Funcionalidades
- ✅ WhatsApp CTA en navbar, hero y contacto
- ✅ Google Forms CTA para propuestas
- ✅ Botón flotante de WhatsApp en mobile
- ✅ Menú móvil con animaciones hamburguesa
- ✅ Scroll progress bar
- ✅ Smooth scroll entre secciones
- ✅ Animations on scroll (Intersection Observer)
- ✅ Analytics ready

## 🛠️ Tech Stack

```
HTML5         - Semántico y accesible
CSS3          - Grid, Flexbox, Gradients, Animations
JavaScript    - Vanilla JS (sin frameworks)
Fonts         - Google Fonts (Poppins)
```

## 📁 Estructura

```
sky-media-web/
├── index.html
├── assets/
│   ├── css/
│   │   ├── style.css         # Estilos principales
│   │   └── animations.css    # Keyframes y animaciones
│   ├── js/
│   │   ├── main.js          # Lógica principal
│   │   └── animations.js    # Funciones de animación
│   └── images/
└── README.md
```

## 🎨 Variables de Color

```css
--color-primary: #FF6B4A        (Naranja principal)
--color-primary-dark: #FF1A47   (Rojo oscuro)
--color-secondary: #FFB84D      (Naranja claro)
--color-dark: #0F1419           (Negro azulado)
--color-text: #E0E0E0           (Texto principal)
```

## 🚀 Como Usar

### Localmente
```bash
# Simplemente abre el archivo en el navegador
open index.html

# O usa Live Server en VSCode
# Extensión: Live Server
```

### Editar Contenido
- **Textos principales**: Edita directamente en `index.html`
- **Estilos**: Modifica `assets/css/style.css`
- **Links**: Actualiza URLs de WhatsApp y Google Forms
- **Logo**: Reemplaza SVG en sección hero

### URLs Importantes
- **WhatsApp**: `https://wa.me/34644941775?text=...`
- **Google Forms**: Actualiza URL en sección contacto
- **Instagram**: `@skymediagencyy`
- **TikTok**: `@skymediagencyy`

## 📊 Animaciones

### Tipos de Animaciones
- `fadeInUp`: Entrada desde abajo con opacidad
- `fadeInLeft/Right`: Entrada lateral
- `float`: Movimiento suave flotante
- `pulse`: Pulso para atraer atención
- `bounce`: Rebote elástico
- `rotate`: Rotación continua (logo)
- `slide`: Deslizamiento suave

### Clases Reusables
- `.fade-in-up` - Animar elemento en scroll
- `.fade-in-left` - Animar desde izquierda
- `.hero-content` - Contenido principal se anima al cargar

## 🔧 Personalización

### Cambiar Colores
```css
:root {
    --color-primary: #TUCOLOR;
    --color-primary-dark: #TUCOLOR;
}
```

### Añadir Nueva Sección
```html
<section id="nueva">
    <div class="section-container">
        <div class="section-header">
            <h2>Nueva Sección</h2>
            <p>Descripción</p>
        </div>
    </div>
</section>
```

### Cambiar Velocidad de Animaciones
En `animations.css`:
```css
animation: fadeInUp 0.8s ease-out; /* Cambiar 0.8s */
```

## 📱 Mobile Breakpoints

```css
768px   - Tablet/Desktop
480px   - Mobile pequeño
```

## ♿ Accesibilidad

- Colores con contraste adecuado
- Textos alt en imágenes
- Navegación con Tab funcional
- Labels en formularios
- Semantic HTML

## 📈 SEO

- Meta tags configurados
- Open Graph para redes
- Estructura semántica
- URLs amigables
- Sitemap listo para añadir

## 🚀 Deployment

### Opción 1: Vercel (Recomendado)
1. Sube a GitHub
2. Conecta con Vercel
3. Deploy automático

### Opción 2: Netlify
1. Arrastra carpeta a Netlify
2. Automático en 30 segundos

### Opción 3: AWS/Hosting
1. Comprime carpeta
2. Sube FTP/SFTP
3. Configura dominio

## 📝 Checklist Antes de Launch

- [ ] URLs de WhatsApp correctas
- [ ] Google Forms URL actualizada
- [ ] Links de redes sociales correctos
- [ ] Testeado en móvil
- [ ] Performance checkeado (Lighthouse)
- [ ] Analytics configurado
- [ ] Favicon añadido
- [ ] 404 page opcional

## 🐛 Troubleshooting

### Las animaciones no funcionan
- Verifica que `animations.css` se carga
- Abre consola (F12) para ver errores

### Responsive roto
- Revisa viewport meta tag
- Limpia cache del navegador

### Links no funcionan
- Verifica URLs correctas
- Abre en nueva pestaña para test

## 📚 Recursos Útiles

- [Google Fonts](https://fonts.google.com/)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/animation)
- [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

## 💼 Contacto

**Sky Media Agency**
- 📱 WhatsApp: +34 644 941 775
- 📷 Instagram: @skymediagencyy
- 🎵 TikTok: @skymediagencyy

---

Hecho con ❤️ por Sky Media Agency  
Transformando negocios locales en marcas que venden.
