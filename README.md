# Álbumes musicales

Aplicación móvil con Expo y React Native para publicar álbumes, consultar sus canciones y compartir reseñas. Supabase se encarga de persistir los datos y las portadas.

## Desarrollo

```bash
npm install
npm start
```

Para validar cambios:

```bash
npx expo lint
npx tsc --noEmit
```

La conexión a Supabase se configura mediante `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`.

## Organización

```text
src/
  app/                 Rutas y layouts de Expo Router
  application/
    useCases/          Validación y casos de uso
  domain/
    entities/          Modelos de negocio
    repositories/      Contratos de persistencia
  infrastructure/
    dtos/              Formatos recibidos de Supabase
    mappers/           Conversión entre DTOs y entidades
    repositories/      Implementaciones de los contratos
    supabase/          Cliente de Supabase
  presentation/
    albums/
      components/      Componentes reutilizables de álbumes
      screens/         Pantallas y estado de interfaz
    theme.ts           Colores compartidos
  di.ts                Composición de infraestructura y casos de uso
```

Las rutas de `src/app` solo conectan Expo Router con las pantallas de `src/presentation`. Las pantallas usan los casos de uso, que dependen de contratos de `src/domain`; `src/di.ts` conecta esos contratos con Supabase. Así, la lógica de negocio no depende de la interfaz ni del proveedor de datos.
