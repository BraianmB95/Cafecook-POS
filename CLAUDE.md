# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Project**: Cafe Cook POS
**Goal**: Sistema punto de venta touch-first para el restaurante Cafe Cook
**Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, framer-motion, Supabase
**Supabase Project ID**: `tenodtoiyhsufyyadglx` (eu-west-1)

---

## Project Structure

### Root Files
- `CLAUDE.md` - Claude Code instructions (this file)
- `package.json`, `tsconfig.json`, `next.config.*` - Framework config
- `.gitignore`, `.env.local` - Git and environment config

### session-context/
CLAUDE memory bank files (managed by /start skill):
- `CLAUDE-activeContext.md` - Current session state, goals, progress
- `CLAUDE-decisions.md` - Architecture decisions and rationale
- `CLAUDE-patterns.md` - Established code patterns and conventions
- `CLAUDE-troubleshooting.md` - Common issues and proven solutions
- `CLAUDE-soul-purpose.md` - Soul purpose definition

### app/
- `app/page.tsx` - Home page (will become floor plan)
- `app/layout.tsx` - Root layout with fonts and metadata
- `middleware.ts` - Supabase session refresh

### lib/
- `lib/supabase/client.ts` - Browser Supabase client
- `lib/supabase/server.ts` - Server Supabase client (with cookies)
- `lib/supabase/middleware.ts` - Session update helper
- `lib/supabase/database.types.ts` - Auto-generated TypeScript types (19 tables)
- `lib/utils.ts` - shadcn cn() utility

### components/
- `components/ui/` - shadcn/ui components

---

## Structure Maintenance Rules

> These rules ensure the project stays organized across sessions.

- **CLAUDE.md** stays at root (Claude Code requirement)
- **Session context** files live in `session-context/` - NEVER at root
- **Scripts** (.sh, .ps1, .py, .js, .ts) go in `scripts/<category>/`
- **Documentation** (.md, .txt guides/reports) go in `docs/<category>/`
- **Config** files (.json, .yaml, .toml) go in `config/` unless framework-required at root
- **Logs** go in `logs/`
- When creating new files, place them in the correct category directory
- Do NOT dump new files at root unless they are actively being worked on
- Periodically review root for stale files and move to correct category

---

## Session Context Files (MUST maintain)

After every session, update these files in `session-context/` with timestamp and reasoning:

- `session-context/CLAUDE-activeContext.md` - Current session state, goals, progress
- `session-context/CLAUDE-decisions.md` - Architecture decisions and rationale
- `session-context/CLAUDE-patterns.md` - Established code patterns and conventions
- `session-context/CLAUDE-troubleshooting.md` - Common issues and proven solutions

**Entry Format**:
```markdown
## HH:MM DD/MM/YY
### REASON
Who:
What:
When:
Where:
Why:
How:
References:
Git Commit:
Potential Issues to face:
```

---

## Common Commands

### Development
```bash
npm run dev        # Start dev server (port 3100)
npm run build      # Production build (validates everything)
npm run lint       # Run linter
```

---

## Current Status

### DONE
- Session initialized with /start skill
- Supabase schema: 8 migrations (enums, structure, menu, service modes, auth, orders, RLS, realtime)
- Seed data: 1 restaurant, 3 zones, 33 tables, 4 stations, 19 categories, 132 menu items, 15 modifiers
- Next.js 16 project setup with Supabase SSR integration
- TypeScript types auto-generated from Supabase schema
- Security advisors resolved (search_path, RLS policies)

### NEED TO DO
- Initialize git with separate GitHub account
- Build POS UI (floor plan, order screen, KDS)
- Activate Custom Access Token Hook in Supabase Dashboard
- Create first admin user

### CRITICAL WARNINGS
- Dutch UI language, Dutch VAT (9% food/non-alcohol, 21% alcohol)
- Dark mode, amber/orange accent, touch-first (44px min targets)
- shadcn v4 uses `@import "shadcn/tailwind.css"`
- Next.js 16 dynamic route params are `Promise<{}>` - use `use(params)` hook

---

## Architecture

- Supabase backend: 19 tables, 10 enums, RLS + realtime
- 19 menu categories, 4 stations (starters/mains/desserts/bar)
- Variants as sibling rows (variant_group_id + variant_label)
- VAT decomposition triggers (9% low, 21% high, from gross prices)
- Auto-close order cascade: payment -> paid_amount trigger -> status closed -> table free
- JWT-based auth with custom claims (role + restaurant_id)
- shadcn/ui (new-york style)

---

## Architecture Decisions

See `session-context/CLAUDE-decisions.md` for full decision log.

---

## Troubleshooting

See `session-context/CLAUDE-troubleshooting.md` for full troubleshooting guide.

---

## IMMUTABLE TEMPLATE RULES

> **DO NOT** edit the template files in `~/claude-session-init-templates/`
> Templates are immutable source-of-truth. Only edit the copies in your project.
