# Prototipo TICs (React + Firebase)

Proyecto base para el deber de Programación Avanzada (7mo Semestre, ESPE). Este repositorio cubre la **parte del Integrante 1**: selección de framework, configuración inicial, rutas, estructura y dependencias.

## 🚀 Stack
- React 18 (componentes reutilizables)
- React Router v6 (ruteo)
- Bootstrap 5 (estilos rápidos)
- Firebase (Firestore) para CRUD NoSQL

## 📦 Instalación
```bash
npm install
npm start
```
Si no tienes el proyecto creado con `create-react-app`, instala Node.js 18+ y luego ejecuta:

```bash
npx create-react-app prototipo-tics
```

> Si usas esta carpeta descargada, **no necesitas** correr `npx create-react-app`; solo `npm install` y `npm start`.

## 🔧 Configurar Firebase
1. Crea un proyecto en [Firebase Console].
2. Habilita Firestore (modo producción o prueba).
3. Copia las credenciales en `src/services/firebaseConfig.js`.
4. Crea la colección `personas` y prueba desde el formulario.

## 🧭 Rutas
- `/` Inicio (instrucciones)
- `/formulario` Crear/editar documentos
- `/lista` Listado con acciones editar/eliminar

## 📁 Estructura
```
src/
  components/
    DataList.jsx
    FormInput.jsx
    NavbarApp.jsx
  pages/
    Home.jsx
    Formulario.jsx
    Lista.jsx
  services/
    firebaseConfig.js
    crudService.js
  App.js
  index.js
  styles.css
```

## ✅ Siguiente (para el equipo)
- Integrante 2: componentes extra (checkboxes, combos)
- Integrante 3: validación avanzada y mensajes de error
- Integrante 4: reglas de seguridad Firestore, pruebas CRUD
- Integrante 5: documento y video (flujo de datos + demo)

---

> Autor: Integrante 1 — Configuración inicial del proyecto.
