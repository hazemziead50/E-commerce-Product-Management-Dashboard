# Category Management (Phase 3)

A dedicated Category Management workspace for an e-commerce admin dashboard, built with React, TypeScript, and TanStack Query, using an asynchronous local mock service persisted in localStorage.

Branch: feat/category-management

---

## Features

- Categories Table (/categories): Displays each category's image, name, slug badge, description, and edit/delete actions with fallback handling for broken images.
- UI States: Supports loading, error with retry, and empty states.
- Reusable Add/Edit Dialog & Zod Schema: Uses a single dialog (CategoryFormDialog) and a single Zod schema factory (createCategorySchema) for both creating and editing categories.
  - Automatically populates form fields with the selected category when editing.
  - Resets form fields and errors when opening in create mode.
  - Displays inline validation errors below each field with accessible attributes (aria-invalid, aria-describedby).
- Validation Rules:
  - name, slug, description, and image URL are all required.
  - slug must be lowercase words separated by single hyphens (^[a-z0-9]+(?:-[a-z0-9]+)*$).
  - slug must be unique across all local categories, excluding the record currently being edited.
  - image must be a valid HTTP or HTTPS URL.
- Async Local Mock CRUD & Confirmation:
  - Implements list, create, update, and delete via an asynchronous mock service with simulated latency and stable IDs (crypto.randomUUID() with fallback).
  - Prompts for confirmation (DeleteCategoryDialog) before deleting a category.
  - Uses TanStack Query hooks with isolated local category cache keys (['local-categories']) and invalidates queries after every successful mutation.

---

## Tech Stack

- Framework: React + TypeScript (Strict Mode)
- Server State & Caching: TanStack Query (@tanstack/react-query)
- Forms & Runtime Validation: React Hook Form + Zod (@hookform/resolvers)
- Styling & UI Components: Tailwind CSS + shadcn/ui + Lucide Icons

---

## Prerequisites

- Node.js: v18.0.0 or higher
- Package Manager: npm (v9+) or pnpm

---

## Getting Started

1. Switch to the Phase 3 branch:
   git checkout feat/category-management

2. Install dependencies:
   npm install

3. Start the development server:
   npm run dev

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| npm run dev | Starts the Vite local development server |
| npm run type-check | Runs strict TypeScript compiler checks |
| npm run lint | Runs ESLint across the codebase |
| npm run build | Builds the production bundle |

---

## Phase 3 Architecture

src/features/categories/
├── api/
│   ├── category.api.types.ts       # LocalCategory & CRUD payload types
│   └── categories.mock.service.ts  # Async localStorage mock service with seed data & stable IDs
├── hooks/
│   ├── category.keys.ts            # Isolated TanStack Query key factory (['local-categories'])
│   ├── useLocalCategoriesQuery.ts  # List query hook
│   └── useCategoryMutations.ts     # Create, update & delete mutations with cache invalidation
├── schemas/
│   └── category.schema.ts          # Reusable Zod schema factory (slug format, uniqueness, HTTP(S) URL)
├── forms/
│   └── category.form.types.ts      # Form input/output types, empty defaults & value mappers
├── components/
│   ├── CategoriesTable.tsx         # Categories table with image fallback & row actions
│   ├── CategoryFormDialog.tsx      # Shared Add/Edit modal dialog using React Hook Form + Zod
│   └── DeleteCategoryDialog.tsx    # Deletion confirmation dialog
└── pages/
    └── CategoriesPage.tsx          # Category management page (loading, error/retry, empty & feedback states)

---

## Local Mock Service & Limitations

- Client-Side Persistence (localStorage): Because DummyJSON provides read-only category endpoints, Phase 3 uses an async local mock service (src/features/categories/api/categories.mock.service.ts) that seeds initial records on first load and persists all changes under STORAGE_KEYS.CATEGORIES (ecommerce_admin_categories).
- Simulated Network Latency: Operations include a short delay (200ms) so loading, pending, and duplicate-submit prevention states can be verified.
- Isolation from Product Data: Local category changes survive page reloads but are completely isolated from DummyJSON product data and product filtering.
- Environment Variables: No additional environment variables are required for Phase 3.

---

## Acceptance Check

1. Open /categories and create a new category with valid fields.
2. Test validation errors with an invalid slug, a duplicate slug, or a non-HTTP(S) image URL.
3. Edit an existing category (keeping its own slug should be allowed).
4. Delete a category via the confirmation dialog.
5. Reload the page (F5 / Ctrl+R) and verify that all local changes persist while DummyJSON product data remains unchanged.
