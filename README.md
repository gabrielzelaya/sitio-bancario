# Banco Titirilquén (CLON) – Sitio NO oficial (Proyecto educativo)

> **Aviso importante:**  
> Este repositorio es un **proyecto educativo** inspirado en la estructura visual de un sitio bancario.  
> **No representa ni está afiliado a ninguna institución financiera real.**  
> Todos los nombres, logos y textos son ficticios y usados solo con fines de práctica.

---

## 🧸 Banco Titirilquén

Banco Titirilquén nace como una propuesta ficticia con estilo animado, inspirado en programas infantiles y títeres, para practicar:

- Desarrollo Frontend
- Maquetación moderna
- Animaciones simples
- Buenas prácticas de UI
- Deploy web

---

## 🚀 Demo local

*(Puedes agregar aquí capturas de pantalla en `/docs` cuando las tengas)*

---

## 🛠️ Tecnologías utilizadas

- **Vite + TypeScript**
- **HTML + CSS**
- Renderizado dinámico en `main.ts`
- Animaciones básicas CSS
- Compatible con **Netlify** / **GitHub Pages**

---

## 📁 Estructura del proyecto

.
├─ public/
│ └─ img/ # Imágenes libres/de autor propias
├─ src/
│ ├─ main.ts # Render dinámico
│ ├─ styles.css # Estilos y animaciones
│ └─ vite-env.d.ts
├─ index.html
├─ package.json
├─ tsconfig.json
└─ README.md

yaml
Copiar código

---

## ⚙️ Instalación y ejecución

### Requisitos
- Node.js 18+ / Bun

### Instalar dependencias
```bash
npm install
Ejecutar entorno de desarrollo
bash
Copiar código
npm run dev
Abrir en el navegador:

arduino
Copiar código
http://localhost:5173
Compilar para producción
bash
Copiar código
npm run build
npm run preview
📦 Deploy
Netlify
Build: npm run build

Output: dist/

GitHub Pages
npm run build

subir dist/ a gh-pages
(o usar GitHub Actions)

🔧 Personalización
Cambia emojis y branding en main.ts

Edita colores en styles.css

Reemplaza imágenes en public/img/

El proyecto incluye mensajes claros aclarando que se trata de un clon educativo.

✅ Roadmap
 Modo oscuro

 Mejoras de accesibilidad (ARIA)

 Animaciones tipo títere

 Microinteracciones más cartoon

🧾 Licencia
Código licenciado bajo MIT.
Puedes usarlo, modificarlo y compartirlo para aprendizaje.

👨‍💻 Autor
Gabriel Zelaya
Proyecto personal — Práctica frontend