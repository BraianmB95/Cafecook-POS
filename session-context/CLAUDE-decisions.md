# Architecture Decisions

## 12:00 10/02/2026

### Variantes como sibling rows
**Status**: Accepted
- Variantes (Klein/Groot, Glas/Fles) son filas hermanas con `variant_group_id` compartido
- Cada variante es un `menu_item` completo con su propio precio
- Más simple que tabla separada de variantes, mejor para queries POS

### VAT decomposition en triggers
**Status**: Accepted
- Precios NL son bruto (incluyen IVA)
- Trigger `fn_recalculate_order_totals` calcula: `vat = gross * rate / (100 + rate)`
- 9% (low) para comida + bebidas sin alcohol, 21% (high) para alcohol
- Descuentos se aplican proporcionalmente al IVA

### app_permission enum para type safety
**Status**: Accepted
- 16 permisos granulares como enum en vez de strings
- Previene typos en policies RLS
- `authorize()` lee del JWT, no hace DB lookup en cada check

### Auto-close order cascade
**Status**: Accepted
- Trigger chain: payment INSERT -> `fn_update_order_paid_amount` -> si paid >= total -> status 'closed' + closed_at -> `fn_update_table_status` -> table 'free' + current_order_id NULL
- Elimina lógica manual de cierre

### JWT custom claims via auth hook
**Status**: Accepted
- `custom_access_token_hook` inyecta `user_role` y `restaurant_id` en JWT
- RLS policies leen JWT en vez de hacer JOINs a profiles/user_roles
- Requiere activación manual en Dashboard: Auth > Hooks

### Supabase SSR (no client-only)
**Status**: Accepted
- Usar `@supabase/ssr` con server + client components
- Middleware para refresh de session
- Server components pueden hacer queries directamente
