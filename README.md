# 🖥️ Gabriel López — Portfolio Web

> Proyecto académico: 10 ejercicios de HTML y CSS en un sitio web completo.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 📋 Ejercicios incluidos

| # | Ejercicio | Descripción |
|---|-----------|-------------|
| 1 | Página HTML básica | Título, h1 "Hola, mundo!" y párrafo con nombre |
| 2 | Enlaces y listas | Enlace a red social + lista de pasatiempos |
| 3 | Tablas | Tabla de países y capitales |
| 4 | Formularios | Formulario con nombre, email, edad y botón de envío |
| 5 | Estilos CSS | Fondo de página de biografía, color y tamaño de fuente |
| 6 | Diseño de caja | Caja con borde, fondo coloreado y slider |
| 7 | Navegación | Barra de navegación horizontal con enlaces internos y externos |
| 8 | Diseño responsivo | Media queries para móvil y escritorio |
| 9 | Galería | Galería con lightbox al hacer clic |
| 10 | Página completa | Encabezado, contenido, barra lateral y pie de página |

---

## 🗂️ Estructura del proyecto

```
gabriel-lopez/
├── index.html          ← Página principal (todos los ejercicios)
├── css/
│   └── styles.css      ← Todos los estilos
├── js/
│   └── main.js         ← Slider, lightbox, formulario
└── README.md           ← Este archivo
```

---

## 🚀 Tutorial: Publicar en GitHub Pages

### Paso 1 — Crear cuenta en GitHub
1. Ve a [github.com](https://github.com) y haz clic en **Sign up**.
2. Ingresa tu email, crea una contraseña y elige un nombre de usuario.
3. Verifica tu email.

---

### Paso 2 — Crear un repositorio nuevo
1. Una vez dentro de GitHub, haz clic en el botón verde **"New"** (arriba a la izquierda).
2. En **Repository name** escribe exactamente: `gabriel-lopez` (o el nombre que prefieras).
3. Asegúrate de que esté en **Public**.
4. Marca la casilla **"Add a README file"**.
5. Haz clic en **"Create repository"**.

---

### Paso 3 — Subir los archivos

#### Opción A — Desde el navegador (más fácil) ✅
1. Dentro de tu repositorio, haz clic en **"Add file" → "Upload files"**.
2. Arrastra y suelta la carpeta completa `gabriel-lopez/` (o los archivos uno a uno).
3. Escribe un mensaje como: `"Agrego proyecto HTML y CSS"`.
4. Haz clic en **"Commit changes"**.

> **Importante:** Mantén la estructura de carpetas:
> - `index.html` debe estar en la raíz
> - `css/styles.css` dentro de la carpeta `css/`
> - `js/main.js` dentro de la carpeta `js/`

#### Opción B — Con Git desde la terminal
```bash
# 1. Clona el repositorio vacío
git clone https://github.com/TU_USUARIO/gabriel-lopez.git

# 2. Copia los archivos del proyecto dentro de la carpeta clonada

# 3. Agrega todo
cd gabriel-lopez
git add .

# 4. Haz el commit
git commit -m "Agrego proyecto HTML y CSS - 10 ejercicios"

# 5. Sube a GitHub
git push origin main
```

---

### Paso 4 — Activar GitHub Pages
1. En tu repositorio, ve a la pestaña **"Settings"** (arriba a la derecha).
2. En el menú izquierdo, haz clic en **"Pages"**.
3. En **"Source"**, selecciona **"Deploy from a branch"**.
4. En **"Branch"**, selecciona **`main`** y la carpeta **`/ (root)`**.
5. Haz clic en **"Save"**.

---

### Paso 5 — Ver tu sitio publicado
1. Espera **1-2 minutos**.
2. Refresca la página de Settings → Pages.
3. Verás un mensaje verde con tu URL:
   ```
   Your site is live at https://TU_USUARIO.github.io/gabriel-lopez/
   ```
4. ¡Abre ese enlace y tu sitio estará en línea! 🎉

---

## 💡 Tips

- Si cambias algo, solo vuelve a subir el archivo modificado y GitHub Pages se actualizará automáticamente en 1-2 minutos.
- Para el formulario de contacto con envío real, cambia el `action` del form en `index.html` por tu email en [FormSubmit](https://formsubmit.co/) y elimina el `e.preventDefault()` en `main.js`.
- Puedes ver tu sitio en el móvil desde el mismo URL — ya es responsivo ✅.

---

*Hecho con HTML, CSS y JavaScript puro — Sin frameworks.*
