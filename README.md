# E-commerce Product Management Dashboard — Phase 2

> **Current Scope (Phase 2 — `feat/product-edit-advanced-forms`):** Editing existing products, deleting products with a confirmation dialog, and managing dynamic product variants (`useFieldArray`) with runtime validation and local persistence.

---

## Tech Stack

- **Framework:** React 19 + TypeScript (Strict Mode)
- **Server State & Caching:** TanStack Query (`@tanstack/react-query`)
- **Routing:** React Router (`react-router-dom`)
- **Forms & Runtime Validation:** React Hook Form + Zod (`@hookform/resolvers`)
- **Styling & UI Components:** Tailwind CSS + shadcn/ui + Lucide Icons

---

## Prerequisites

- **Node.js:** v18.0.0 or higher
- **Package Manager:** npm (v9+) or pnpm

---

## Getting Started

1. **Clone the repository and switch to the Phase 2 branch:**
   ```bash
   git clone <repository-url>
   cd E-commerce-Product-Management-Dashboard
   git checkout feat/product-edit-advanced-forms
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (Optional):**
   Create a `.env` file in the project root:
   ```env
   VITE_API_BASE_URL=https://dummyjson.com
   ```
   *(Defaults to `https://dummyjson.com` in `src/config/constants.ts` if omitted.)*

4. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite local development server |
| `npm run type-check` | Runs strict TypeScript compiler checks (`tsc -b --noEmit`) |
| `npm run lint` | Runs ESLint across the codebase |
| `npm run build` | Type-checks and builds the production bundle |

---

## Phase 2 Features & Implementation Details

1. **Edit Product Workflow (`/products/:id/edit`):**
   - Fetches single product details via `GET /products/{id}` using `useProductQuery`.
   - Guards against invalid route IDs (e.g., `/products/abc/edit`), loading states, network failures with retry, and missing/404 products before rendering the form.
   - Reuses `<ProductForm />`, populates initial fields via `reset()` on initial load or route `id` change, and preserves unsaved user edits during background refetches.
   - Submits updates via `PATCH /products/{id}` (`useUpdateProductMutation`) and invalidates both product list and detail queries upon success.

2. **Product Variants (`useFieldArray` & Zod Validation):**
   - Dynamic repeatable variant rows (`name`, `sku`, `price`, `stock`) keyed by React Hook Form's stable `field.id`.
   - Runtime validation enforces required variant names and SKUs, unique SKUs across all variants (and distinct from the main product SKU), positive prices (`> 0`), and non-negative integer stock (`>= 0`).
   - Inline error messages are displayed directly beside the offending variant fields.

3. **Delete Product Workflow (`DeleteProductDialog`):**
   - Triggered from the Products table row action.
   - Displays the target product's title, allows safe cancellation without firing a request, disables duplicate confirmations while pending, and executes `DELETE /products/{id}` via `useDeleteProductMutation`.

---

## Phase 2 Architecture

```text
src/
├── app/
│   └── routes.tsx                         # Route registration for /products/:id/edit
└── features/
    └── products/
        ├── api/
        │   ├── products.api.ts            # getProductById, updateProduct (PATCH), deleteProduct (DELETE)
        │   └── products.api.types.ts      # ProductVariant, UpdateProductPayload, DeleteProductResponse
        ├── hooks/
        │   ├── useProductQuery.ts         # Detail query with ID validation guard
        │   ├── useUpdateProductMutation.ts
        │   └── useDeleteProductMutation.ts
        ├── schemas/
        │   └── product.schema.ts          # productVariantSchema + superRefine unique SKU check
        ├── forms/
        │   ├── product.form.defaults.ts   # Default empty variants array
        │   └── product.form.mappers.ts    # Maps API product + stored variants to/from form values
        ├── components/
        │   ├── ProductForm.tsx            # Extended with Product Variants section (useFieldArray)
        │   ├── DeleteProductDialog.tsx    # Accessible confirmation modal for deletion
        │   └── ProductsTable.tsx          # Enabled Edit link and Delete action button
        ├── pages/
        │   ├── EditProductPage.tsx        # Route guards, query states, and update submission
        │   └── ProductsListPage.tsx       # Delete dialog state and simulated deletion feedback
        └── utils/
            └── productVariants.storage.ts # localStorage persistence helpers for product variants
```

---

## API & Known Limitations (Phase 2)

- **Simulated Mutations (`PATCH` & `DELETE`):** DummyJSON simulates `PATCH /products/{id}` and `DELETE /products/{id}` responses without persisting changes to its server database. Refetching restores the original server record, and newly created IDs from Phase 1 cannot be fetched via `GET /products/{id}`. Use an existing product ID (e.g., `/products/1/edit`) to test editing and deletion. Clear simulation notices are displayed upon update and deletion.
- **Separation & Local Persistence of Product Variants:** Product variants are an assignment-specific form extension outside the documented DummyJSON product schema. Variants are stripped from `PATCH` request payloads and persisted locally in `localStorage` under `ecommerce_admin_product_variants_{id}` so they survive page reloads, and are automatically cleaned up when a product is deleted.