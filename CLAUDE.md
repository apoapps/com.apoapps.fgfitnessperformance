# CONTEXTO TÉCNICO MAESTRO

**EXPO 52+ / NATIVEWIND v5 / SUPABASE**

**MCPPROYECTO:** FgFitnessPerformance (App de Entrenamiento de Alto Rendimiento)

**STACK:**

- Expo SDK 52+
- React Native 0.76+ (New Arch)
- Bun
- Supabase

**AGENTE:** Claude Code Haiku 4.5+ (con acceso MCP a Base de Datos de supabase y context7 para documentacion actualizada).

---

## 1. Reglas Absolutas (STRICT MODE)

- **ZERO YAPPING:** Generar código inmediatamente. Omitir explicaciones, saludos o conclusiones.
- **MINIMALISMO DOCUMENTAL:** Prohibido comentar código obvio. Solo comentar lógica de negocio compleja (algoritmos, regex,
  mutaciones optimistas).
- **SUPABASE MCP FIRST:**
  - No alucinar esquemas: USA TUS HERRAMIENTAS (`supabase.get_schema`) para ver las tablas reales antes de escribir SQL o TS.
  - **Environment:** Asume acceso a `PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_ANON_KEY` en `.env`.
- **LIBRERÍAS RESTRINGIDAS:**
  - **UI:** Solo `react-native`, `expo-*`, `nativewind`, `react-native-reanimated`, `@shopify/flash-list`.
  - **Data:** `b`, `@tanstack/react-query`.
  - **Icons:** `lucide-react-native` (o Material Symbols si es estrictamente necesario por diseño).
  - **Storage:** `expo-secure-store` (Auth), `expo-file-system`.
  - **NO USAR:** Redux, MobX, NativeBase, Tamagui, Gluestack.
  checa el directorio for-claude y ponle gitignore

---

## 2. Sistema de Diseño (Industrial Void / Neon)

- **Configuración:** NativeWind v5 (Tailwind v4 mode).
- **Fuentes:** Spline Sans (Sans/Body), Antonio (Display/Impact). Cargar con expo-font.

### 2.1 Tokens de Color (Strict Hex Mapping)

Implementar en `global.css` y `tailwind.config.js`.

| Token             | Hex     | Concepto Visual                       |
| ----------------- | ------- | ------------------------------------- |
| primary           | #ffd801 | Acción Principal, Brand               |
| background        | #0A0A0A | Fondo Global (OLED Black)             |
| surface           | #121212 | Tarjetas, Headers                     |
| surface-highlight | #18181b | Elementos secundarios (void-concrete) |
| text-main         | #EDEDED | Lectura principal                     |
| text-muted        | #A1A1AA | Metadatos                             |
| neon-yellow       | #e3ff00 | High Energy / Temporizadores          |
| neon-cyan         | #00f3ff | Estadísticas                          |
| neon-magenta      | #ff00ff | Alertas Críticas                      |
| border-void       | #27272a | Separadores sutiles                   |

### 2.2 Patrones UI

- **Bordes:**
  - `rounded-[1rem]` (DEFAULT)
  - `rounded-[2rem]` (lg)
  - `rounded-[3rem]` (xl)
- **Listas:** FlashList OBLIGATORIO para >10 items. `estimatedItemSize` mandatorio.
- **Carga:** Skeleton de alta fidelidad (usando reanimated loop de opacidad sobre `bg-surface-highlight`). Nada de spinners
  globales.
- **Animaciones:** `Animated.View` (Reanimated) para micro-interacciones (press, entry).

---

## 3. Arquitectura de Componentes

- **Regla de Oro:** Un componente = Un archivo.
- **Estructura:**
  ```
  /components
    /ui -> Button.tsx, Input.tsx, Card.tsx (Sin lógica de negocio)
  /features
    /workout (WorkoutCard.tsx)
    /auth (LoginForm.tsx)
  /navigation -> TabBar.tsx
  /hooks -> useAuth.ts, useWorkout.ts (Lógica separada de UI)
  /types -> database.types.ts (Generado por Supabase)
  ```
  ## 5. Directory Structure
  /components /ui -> Pure UI (Button.tsx, Input.tsx) - No business logic /features /workout -> (WorkoutCard.tsx, useWorkout.ts)
  /auth -> (LoginForm.tsx, useAuth.ts) /app -> Expo Router pages /lib -> Supabase client, utils /types -> Global TS types &
  Database types

## 6. Development Commands

- `bun start` -> Run Expo

---
