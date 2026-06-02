# GitHub Setup Instructions - Sky Media Agency

## Para subir el código a GitHub:

### Opción 1: Crear un repositorio nuevo en GitHub (Recomendado)

1. **Ve a GitHub** → https://github.com/new
2. **Nombre del repositorio:** `sky-media-web`
3. **Descripción:** `Sitio web elegante para Sky Media Agency - Agencia de contenido estratégico para Instagram y TikTok`
4. **Privacidad:** Elige "Public" o "Private" según prefieras
5. **NO marques "Initialize repository"** (ya tiene archivos locales)
6. **Click en "Create repository"**

### Después de crear el repositorio:

Ejecuta estos comandos en la terminal (en la carpeta del proyecto):

```bash
cd "c:\Users\Lenovo\Desktop\Sky Media Agency\sky-media-web"

# Añade el origen remoto (reemplaza tu-usuario con tu usuario de GitHub)
git remote add origin https://github.com/tu-usuario/sky-media-web.git

# Renombra la rama principal (si es necesario)
git branch -M main

# Push al repositorio remoto
git push -u origin main
```

### Opción 2: Si ya tienes un repositorio existente

```bash
cd "c:\Users\Lenovo\Desktop\Sky Media Agency\sky-media-web"

git remote set-url origin https://github.com/tu-usuario/sky-media-web.git
git branch -M main
git push -u origin main
```

## Verificación

✅ Ve a https://github.com/tu-usuario/sky-media-web
✅ Deberías ver todos los archivos del proyecto

## Deployment a Vercel (Opcional)

1. Ve a https://vercel.com
2. Conecta tu cuenta de GitHub
3. Importa el repositorio `sky-media-web`
4. Vercel auto-detectará que es Next.js
5. Click en "Deploy"

**Tu sitio estará disponible en:** https://sky-media-web.vercel.app (o similar)

---

**Notas:**
- Asegúrate de tener Git instalado
- La rama actual está en `main`
- El proyecto está completamente funcional y listo para producción
