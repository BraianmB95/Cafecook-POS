# Active Context

**Last Updated**: 12:00 10/02/2026
**Current Goal**: Fase 1 completada - Supabase schema + Next.js setup

## Current Session
- **Started**: 10/02/2026
- **Focus**: Fase 1 - Supabase database schema + seed data + Next.js project setup
- **Status**: Complete

## Progress
- [x] 8 migraciones aplicadas (enums, structure, menu, service_modes, auth, orders, RLS, realtime)
- [x] Seed data completo (132 menu items, 33 tables, 19 categories, etc.)
- [x] Security advisors resueltos (search_path, RLS policy tightening)
- [x] Next.js 16.1.6 project creado con TypeScript + Tailwind v4
- [x] Supabase SSR integration (client, server, middleware)
- [x] TypeScript types auto-generados (19 tablas)
- [x] shadcn/ui inicializado
- [x] npm run build exitoso

## Notes
- Supabase project: `tenodtoiyhsufyyadglx` (eu-west-1)
- Dev server configurado en puerto 3100
- Next.js 16 depreca middleware.ts a favor de "proxy" (warning, funciona aún)
- Custom Access Token Hook requiere activación manual en Dashboard

## Next Session
- Activar Custom Access Token Hook en Dashboard
- Crear primer usuario admin
- Build POS UI: floor plan (page.tsx) y order screen
- Implementar autenticación (login con PIN)
