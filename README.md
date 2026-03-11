# Chat en Tiempo Real hecho por Jarol Riquelme

Aplicación de chat en tiempo real desarrollada como prueba técnica para la postulación al cargo de Desarrollador Frontend en Finmarkets. El proyecto está compuesto por tres módulos independientes: un servidor de WebSockets y dos clientes frontend, uno construido con React y otro con Vue 3, ambos con la misma funcionalidad.

---

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior

---

## Instrucciones para ejecutar el proyecto

Cada módulo debe ejecutarse en una terminal separada.

### 1. Servidor de WebSockets

Agrege una nueva carpeta a la prueba que es el Backend de este chat trabajado con Node.

```bash
cd socket-server
npm install
node server.js
```

El servidor de prueba queda disponible en `http://localhost:3001`.

### 2. Cliente React

```bash
cd react-chat
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

### 3. Cliente Vue

```bash
cd vue-chat
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5174` (o el siguiente puerto libre).

---

## Arquitectura del Proyecto

El proyecto sigue una arquitectura cliente-servidor desacoplada como:

```
socket-server/     → Servidor Node.js con Socket.IO
react-chat/        → Cliente React 19 + TypeScript + Vite
vue-chat/          → Cliente Vue 3 + TypeScript + Vite + Pinia
```

El servidor actúa como intermediario de mensajes: recibe los eventos message de cualquier cliente conectado y los reemite a todos los demás broadcast. También lleva un conteo de usuarios conectados en tiempo real.

Ambos clientes se conectan al mismo servidor y son completamente interoperables: un mensaje enviado desde React aparece en Vue y viceversa, demostrando que ambos frameworks son compatibles a conectarse al mismo servidor.

---

## Decisiones técnicas

**Socket.IO sobre WebSockets nativos**  
Se eligió Socket.IO por su manejo automático de reconexión, compatibilidad con distintos transportes y la simplicidad de su API para emitir y escuchar eventos. El cliente está configurado con autoConnect: false para controlar el ciclo de vida de la conexión de forma explícita, con reintentos automáticos (5 intentos, cada 1 segundo).

**React: Zustand**  
El estado global del chat en React se maneja con Zustand. Se eligió sobre Redux por su API minimalista sin boilerplate: no requiere reducers, actions ni Provider. La store centraliza el estado del socket, mensajes, usuario y conexión, exponiendo un hook useChat que cualquier componente consume directamente. La persistencia en localStorage se maneja dentro del propio store al actualizar el estado, sin necesidad de efectos externos.

**Vue: Pinia**  
En el cliente Vue se utiliza Pinia como gestor de estado, que es la solución oficial recomendada para Vue 3. La store está organizada con la Composition API (ref, watch) para mantener consistencia con el estilo del resto del proyecto.

**Persistencia en localStorage**  
Los mensajes y el nombre de usuario se persisten en localStorage, de modo que al recargar la página el historial se mantiene sin necesidad de un servidor backend encendido o apagado.

**TypeScript en los tres módulos frontend**  
Tanto React como Vue usan TypeScript con modo estricto activado. Esto garantiza tipado en los mensajes, componentes y servicios, reduciendo los errores en tiempo de desarrollo.

**Vite como bundler**  
Los 2 proyectos usan Vite para un entorno de desarrollo con HMR instantáneo y builds optimizados.

---

## Conclusión personal: React vs Vue

Habiendo implementado la misma aplicación en ambos frameworks, mi experiencia fue la siguiente:

**Vue se sintió más rápido de escribir.** La estructura de los Single File Components (`.vue`) es muy intuitiva: todo lo que pertenece a un componente vive en un solo archivo dividido en `<script>`, `<template>` y `<style scoped>`. No hay que pensar en dónde poner los estilos ni cómo encapsularlos, el framework ya lo resuelve. Pinia también resultó más directa que Zustand: menos configuración y la Composition API hace que la store se lea como código Vue normal.

**React da más control, pero exige más decisiones.** Cada cosa que Vue trae resuelta de fábrica, en React hay que elegirla: CSS Modules para encapsular estilos, Zustand para el estado global, organizar el ciclo de vida del socket con `useEffect`. No es malo, pero implica más fricción al arrancar.

**En velocidad de desarrollo**, Vue ganó claramente en este proyecto. El código resultó más conciso y la curva para llegar a algo funcional y prolijo fue más corta. React compensa con un ecosistema más grande y mayor demanda en el mercado, pero para una aplicación de esta escala Vue fue la opción más ágil.

