# 🧺 CookMatch

**¿Qué te apetece comer hoy?** CookMatch es una despensa virtual que sugiere recetas según lo que ya tienes en casa, y te guía cocinándolas paso a paso.

## La historia

CookMatch nació como mi proyecto de fin de ciclo de DAM: una app Android donde apuntabas los ingredientes de tu despensa y te sugería recetas. La presenté, funcionaba… y perdí el código por no subirlo a Git. Lo que sobrevivió fue el diseño en Figma: el planteamiento original y una versión «pro» con prototipo navegable, que era donde quería llegar algún día.

Este repo es esa reconstrucción, años después y ya como desarrolladora profesional: el mismo producto, rehecho en web con mi stack real y con las ideas que siempre tuve para él —el lector de tickets de supermercado que llena tu despensa sola, las sugerencias desde tus favoritas y tu historial, y el modo cocina con tarjetas paso a paso de verdad—.

## Qué hace hoy (v1)

- **Login** con Google o como invitada *(simulado en esta versión, ver abajo)*.
- **Despensa** en una sola caja: escribes o tocas ingredientes y aparecen ahí mismo. «Toca para añadir» sugiere desde tus **favoritas** y tus **recetas ya cocinadas**, con el motivo de cada sugerencia.
- **Escaneo de ticket** *(simulado)*: revisión de lo encontrado, con lo no comestible excluido y lo que ya tienes marcado, antes de llenar tu despensa.
- **Recetas** ordenadas por porcentaje de coincidencia con tu despensa, enseñando qué te falta. Pestañas de Sugeridas, Favoritas y Cocinadas.
- **Modo cocina**: tarjetas paso a paso, una cada vez, con los ingredientes detallados en su paso, líquidos en ml y temporizadores activables. Al terminar, la receta queda en tu historial.

Las 5 recetas son reales, de mi recetario de batch cooking.

## Stack

- **Vue 3 + TypeScript** con Vite
- **CSS propio**, sin frameworks de utilidades: la identidad cálida (crema, blanco cálido, marrón y naranja solo en la acción principal) vive en `src/assets/main.css`
- Estado en `localStorage` (en v2, backend)

Mi stack de trabajo es Python/Django y TypeScript/Vue con CSS, y este proyecto está construido con él a propósito.

## Cómo correrlo

```bash
npm install
npm run dev
```

Para compilar a producción:

```bash
npm run build
```

## Estructura

```
src/
  data/        Tipos y recetas (datos puros, sin lógica)
  services/    Estado (despensa, favoritas, historial), auth y lector de tickets
  components/  Tarjeta de receta y escaneo de ticket
  views/       Login, Despensa, Recetas y Modo cocina
  assets/      CSS global e identidad visual
```

## Qué es simulado (honestidad ante todo)

- **Login con Google**: la pantalla y el flujo existen, pero no hay OAuth real ni se pide ninguna contraseña. `src/services/auth.ts` deja la interfaz preparada para conectar Google Identity Services.
- **Lector de tickets**: devuelve un ticket de ejemplo ya normalizado para enseñar el flujo completo. `src/services/ticket.ts` es el único módulo a cambiar cuando llegue el OCR real.
- **«La más cocinada»**: hoy es una marca en los datos; saldrá de datos reales cuando haya usuarias.

## Roadmap v2

1. **Backend Django** con API: usuarias, despensas, favoritas e historial en servidor.
2. **OAuth real con Google**.
3. **OCR real de tickets**: foto → texto → normalización de nombres de supermercado a ingredientes.
4. Más recetas y cantidades que escalan por comensales.
5. Tests y despliegue con demo pública.

---

Hecho por [María Carballo](https://github.com/Srtarya) · Tenerife

## Fotos de las recetas

Fotos de plato enlazadas desde sus fuentes (sustituibles por fotos propias):
curry (kissmychef.com), satay (nourishdeliciously.com), pimientos asados
(kierstenhickman.com), teriyaki (thewholecook.com) y boloñesa
(pollsandinsights.com, foto de Unsplash).
