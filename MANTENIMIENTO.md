# 🚀 Sky Media Agency - Guía Rápida de Mantenimiento

## 📌 Localización del Proyecto
```
c:\Users\Lenovo\Desktop\Sky Media Agency\sky-media-web\
```

## 🔗 GitHub
- **Repo**: https://github.com/cesarpuertaiglesias-create/sky-media-web
- **Branch**: main
- **Token**: Guardado en memoria de sesión

---

## ✏️ Editar Contenido

### Cambiar Textos
1. Abre `index.html` en VSCode
2. Busca el texto en la sección correspondiente
3. Edita directamente
4. Guarda (Ctrl+S)

**Ejemplo**: Cambiar título del hero
```html
<!-- Línea ~120 en index.html -->
<h1 class="hero-title">Tu nuevo título aquí</h1>
```

### Cambiar Colores
Edita `assets/css/style.css` línea ~20:
```css
:root {
    --color-primary: #FF6B4A;        /* Cambiar aquí */
    --color-primary-dark: #FF1A47;   /* Cambiar aquí */
    --color-secondary: #FFB84D;      /* Cambiar aquí */
}
```

### Cambiar Velocidad de Animaciones
En `assets/css/style.css` busca `animation:` y cambia la duración:
```css
animation: fadeInUp 0.8s ease-out;  /* 0.8s = duración */
```

Más rápido = 0.3s  
Más lento = 1.5s

### Actualizar URLs de WhatsApp
Busca todos los `wa.me` en `index.html` y cambia:
```html
<!-- ANTES -->
https://wa.me/34644941775?text=...

<!-- DESPUÉS -->
https://wa.me/TUNUMERO?text=...
```

**Ubicaciones a cambiar**:
- Navbar CTA (línea ~50)
- Hero button (línea ~130)
- Floating button (línea ~480)
- Contact section (línea ~400)

### Actualizar Google Forms
Encuentra estos botones y reemplaza el URL:
```html
<!-- ANTES -->
href="https://docs.google.com/forms/d/e/1FAIpQLSfV3_5_5_5.../viewform"

<!-- DESPUÉS -->
href="https://docs.google.com/forms/d/e/TU_FORM_ID/viewform"
```

**Ubicaciones**:
- Hero section (línea ~135)
- Contact section (línea ~405)

---

## 🎨 Personalizaciones Avanzadas

### Añadir Nueva Sección
```html
<section id="nueva" class="nueva-seccion">
    <div class="section-container">
        <div class="section-header">
            <h2>Título de la Sección</h2>
            <p>Subtítulo o descripción</p>
        </div>
        <!-- Contenido aquí -->
    </div>
</section>
```

Luego añade CSS en `style.css`:
```css
.nueva-seccion {
    background: var(--color-dark);
    padding: 100px 0;
}
```

### Cambiar Fuente
En `index.html` línea ~15 reemplaza:
```html
<!-- ANTES -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&display=swap" rel="stylesheet">

<!-- DESPUÉS -->
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;600;700&display=swap" rel="stylesheet">
```

Luego en `style.css` línea ~12:
```css
--font-primary: 'Roboto', sans-serif;
```

---

## 🔧 Activar Funciones Avanzadas

### Scroll Progress Bar
Ya está activo. Para desactivar, comenta en `main.js` línea ~170:
```javascript
// createProgressBar();  // Comentado para desactivar
```

### Parallax Effect
Añade `data-parallax="0.5"` a cualquier elemento:
```html
<div class="hero-image" data-parallax="0.5">
    <!-- Flotará al scrollear -->
</div>
```

### Magnetic Button Effect
Automático en todos los botones. Para desactivar:
En `animations.js`, comenta línea ~190:
```javascript
// document.querySelectorAll('.btn').forEach(btn => {
//     addMagneticEffect(btn);
// });
```

---

## 🚀 Deploy a Producción

### Opción 1: Vercel (Recomendado - 2 minutos)
```bash
# 1. Ve a https://vercel.com/new
# 2. Conecta tu GitHub
# 3. Selecciona cesarpuertaiglesias-create/sky-media-web
# 4. Click "Deploy"
# 5. Listo! Tu sitio está en vivo
```

### Opción 2: Netlify (Muy fácil)
```bash
# 1. Ve a https://app.netlify.com/
# 2. Click "New site from Git"
# 3. Selecciona GitHub y el repo
# 4. Deploy automático
```

### Opción 3: Tu servidor (FTP)
```bash
# 1. Abre tu cliente FTP
# 2. Sube toda la carpeta sky-media-web/ a public_html/
# 3. Apunta tu dominio
# 4. ¡Listo!
```

---

## 📊 Monitoreo y Testing

### Test Responsivo en VSCode
1. Abre el archivo `index.html`
2. Click derecho → "Open with Live Server"
3. Presiona F12 para DevTools
4. Click el icono mobile (Ctrl+Shift+M)
5. Prueba a diferentes tamaños

### Verificar Performance
1. Abre el sitio en navegador
2. Presiona F12
3. Pestaña "Lighthouse"
4. Click "Analyze page load"
5. Target: Score > 90

### Ver Errores JavaScript
1. Presiona F12
2. Pestaña "Console"
3. Busca mensajes rojos

---

## 🔄 Actualizar en GitHub

Después de hacer cambios locales:
```bash
cd "c:\Users\Lenovo\Desktop\Sky Media Agency\sky-media-web"
git add .
git commit -m "📝 Descripción del cambio"
git push origin main
```

---

## 📱 Testing en Mobile Real

### Desde tu PC local
1. Abre terminal: `ipconfig`
2. Anota tu IP local (ejemplo: 192.168.1.50)
3. En VSCode con Live Server activo
4. En tu móvil abre: `http://192.168.1.50:5500`
5. Prueba responsive

---

## 🐛 Troubleshooting

### "Las animaciones no funcionan"
- ✅ Verifica que `animations.css` está linkeado en `index.html` línea ~10
- ✅ Recarga la página (Ctrl+F5)
- ✅ Limpia cache (DevTools → Settings → Network → Disable cache)

### "El menú móvil no funciona"
- ✅ Verifica que `main.js` está linkeado al final del HTML
- ✅ Abre consola (F12) y busca errores
- ✅ Verifica que elemento tiene ID `navMenu`

### "WhatsApp no abre"
- ✅ Verifica que el número tiene +34
- ✅ Escapa los parámetros URL correctamente
- ✅ Prueba en navegador móvil

### "Sitio lento"
- ✅ Comprime imágenes con TinyPNG
- ✅ Minifica CSS/JS (online tool)
- ✅ Habilita gzip en hosting

---

## 📚 Archivos Importantes

| Archivo | Propósito | Editar si... |
|---------|-----------|------------|
| `index.html` | Estructura | Cambios de contenido |
| `assets/css/style.css` | Estilos | Cambios de diseño/colores |
| `assets/css/animations.css` | Animaciones | Quieres nuevos efectos |
| `assets/js/main.js` | Interactividad | Cambios de funciones |
| `assets/js/animations.js` | Efectos avanzados | Parallax, 3D, etc. |
| `.gitignore` | Git config | Casi nunca |
| `README.md` | Documentación | Actualizar notas |

---

## 🎯 Checklist Pre-Launch

- [ ] Números de WhatsApp correctos
- [ ] Google Forms URL actualizada
- [ ] Testeado en móvil
- [ ] Performance > 90 (Lighthouse)
- [ ] Sin errores en consola
- [ ] Redes sociales linkeadas
- [ ] Meta tags actualizados
- [ ] Favicon añadido (opcional)
- [ ] Deployed en hosting
- [ ] Dominio apuntando correctamente

---

## 👨‍💻 Stack Técnico

- **HTML5** - Semántico, accesible
- **CSS3** - Grid, Flexbox, Animations, Custom Properties
- **JavaScript** - Vanilla (sin librerías)
- **Fuente** - Google Fonts (Poppins)
- **Hosting** - Vercel/Netlify/Traditional
- **Versionado** - Git + GitHub

---

## 📞 Soporte Rápido

**Si el sitio no se ve bien**:
1. Limpia cache (Ctrl+F5)
2. Abre en incógnito
3. Prueba otro navegador

**Si no funciona algo**:
1. Abre DevTools (F12)
2. Busca errores en "Console"
3. Copia el error y búscalo en Google

**Si quieres hacer cambios grandes**:
1. Crea una rama nueva: `git checkout -b feature/nombre`
2. Haz los cambios
3. Prueba bien
4. Merge a main: `git checkout main && git merge feature/nombre`

---

## ✨ Tips & Tricks

- Usa `<!-- Comentarios HTML -->` para recordatorios
- Chrome DevTools tiene un color picker para verificar colores
- Lighthouse está en las DevTools para auditorías
- Prepara imágenes en WebP para más velocidad
- Google Fonts permite offline si las descargas

---

**Última actualización**: Sesión actual  
**Versión**: 1.0 Vanilla  
**Status**: Production Ready ✅

¿Necesitas ayuda? Pregunta cualquier cosa sobre Sky Media Agency.
