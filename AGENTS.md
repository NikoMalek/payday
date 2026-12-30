# AGENTS.md — Payday

> Contexto para agentes y desarrolladores. La documentación de usuario
> (instalación y uso) está en [README.md](README.md).

## Resumen

Cuenta regresiva hecha con React. Por defecto cuenta los días hasta el próximo
día de pago (día 4 de cada mes); también trae Navidad, Año Nuevo y una fecha
personalizada. Tiene dos estilos: el clásico y el de Milhouse.

Es un sitio estático: no hay servidor, cuentas ni base de datos. Lo que elige
el usuario se guarda en el `localStorage` de su navegador.

## Estructura

| Ruta | Contenido |
|---|---|
| `src/index.tsx` | Punto de entrada y botón para cambiar de estilo |
| `src/contador-dias.tsx` | Contador con el estilo clásico |
| `src/contador-dias-Milhouse.tsx` | Contador con el estilo Milhouse |
| `src/selector-fecha.tsx` | Menú de fechas predefinidas y personalizadas |
| `.github/workflows/ci.yml` | CI: revisa tipos y compila en cada PR |

## Comandos

Requiere Node 20.19 o superior de la rama 20, o 22.12 o superior. El gestor de
paquetes es pnpm, en la versión que fija `packageManager` en `package.json`: no
agregues archivos de bloqueo de npm ni de yarn. `pnpm-workspace.yaml` evita
instalar versiones publicadas hace menos de 24 horas.

```bash
pnpm install
pnpm dev        # servidor de desarrollo
pnpm typecheck  # revisa los tipos
pnpm build      # compila en dist/
pnpm preview    # sirve lo compilado
```

Antes de abrir un PR, `pnpm typecheck` y `pnpm build` deben pasar.

## Reglas

- Los textos que ve el usuario van en español.
- Las fechas se calculan en la hora local del usuario. `toISOString()` devuelve
  la fecha en UTC, que en Chile puede ser la del día siguiente.
- No rompas los datos guardados. Claves actuales de `localStorage`:
  `customDate`, `customName` y `displayText`. Si cambia el formato, migra lo que
  el usuario ya tenía.
- La página debe seguir siendo liviana: justifica cada dependencia nueva y
  cuida el peso de imágenes, videos y fuentes.
- Nunca subas secretos ni archivos `.env`.
- Usa Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`) y Pull Requests
  pequeños que expliquen qué cambia y cómo se probó.
