# Gestor de Tareas UNCP

Este proyecto es una aplicación de tareas desarrollada en React + Vite que implementa un administrador de estado complejo usando `useReducer`, persistencia con `localStorage` y optimización con hooks como `useMemo`, `useCallback` y `useRef`.

## Justificación Técnica de los Hooks

### `useReducer` vs `useState`
- El estado principal de la aplicación combina `items`, `filter` y `sort`.
- Usar `useState` para cada configuración requeriría múltiples actualizadores y validaciones distribuidas.
- `useReducer` centraliza la lógica de mutación en `tasksReducer`, ofreciendo una función pura y un estado inmutable que facilita la lectura y el mantenimiento.

### `useMemo` y `useCallback`
- `useMemo` evita recalcular el listado filtrado y ordenado en cada render cuando `tasks`, `filter` o `sort` no cambian.
- `useCallback` estabiliza el handler `handleRemove` para evitar que componentes hijos reciban funciones nuevas en cada render.
- Estas optimizaciones son clave para mejorar el rendimiento en listas y evitar renders innecesarias.

### `useRef`
- `useRef` permite interactuar directamente con el DOM sin causar repintados.
- En `TaskList`, se usa para enfocar el `input` interno después de cambios en la cantidad de tareas.
- Esto mejora la experiencia de usuario sin afectar el ciclo de render.

## Flujo de Estado y Ciclo de Render

1. El usuario interactúa con la UI (agrega tarea, cambia filtro, alterna tema).
2. Se despacha una acción (`dispatch`) con su payload.
3. `useReducer` ejecuta `tasksReducer` como función pura y devuelve el nuevo estado.
4. El estado actualizado dispara un re-render del componente.
5. `useEffect` sincroniza el estado con `localStorage`.
6. `useMemo` recalcula solo si cambian `tasks`, `filter` o `sort`.
7. El DOM se actualiza con la lista procesada y los controles.

## Estado y Persistencia

- El hook `useLocalStorage` abstrae la lectura y escritura en `localStorage`.
- El estado inicial se carga desde `localStorage` si existe.
- Cada modificación del reducer se persiste automáticamente.

## Verificación y Profiler

1. Ejecutar `npm install` si aún no se instalaron dependencias.
2. Ejecutar `npm run dev` y abrir la aplicación.
3. Verificar en consola que no hay warnings de dependencias olvidadas (`exhaustive-deps`).
4. Abrir React DevTools con Profiler.
5. Grabar mientras alternas entre modo claro y oscuro.
6. Comprobar que `TaskList` mantiene su filtrado/ordenamiento sin recomputaciones innecesarias gracias a `useMemo`.

## Archivos Principales

- `src/App.jsx` — punto de entrada y conexión del reducer con el provider de tema.
- `src/contexts/ThemeContext.jsx` — manejo de tema claro/oscuro y persistencia en `localStorage`.
- `src/hooks/useLocalStorage.js` — hook personalizado para guardar estado en `localStorage`.
- `src/hooks/useTasksReducer.js` — reducer que maneja añadir, eliminar, alternar, filtrar y ordenar tareas.
- `src/components/TaskList.jsx` — componente de lista optimizado con `useMemo`, `useCallback` y `useRef`.

## Notas

- El cambio de tema se aplica en el `<body>` para habilitar estilos globales.
- La aplicación conserva la lista de tareas después de recargar la página.
