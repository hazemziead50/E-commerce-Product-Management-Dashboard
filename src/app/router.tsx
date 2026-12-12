import { createBrowserRouter,Navigate } from "react-router";
import { AdminLayout } from '@/components/layout/AdminLayout';
import { CreateProductPage } from '@/features/products/pages/CreateProductPage';
import { ProductsListPage } from '@/features/products/pages/ProductsListPage';
import { NotFoundPage } from "@/components/layout/NotFoundPage";
import { EditProductPage } from "@/features/products/pages/EditProductPage";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/products" replace />,
      },
      
      {
        path: "products/new",
        element: <CreateProductPage />,
      },
      {
        path: "products",
        element: <ProductsListPage/>,
      },
      {
        path: 'categories',
        element: (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            Categories Management Workspace (Phase 3)
          </div>
        ),
      },
      {
        path: 'products/:id/edit',
        element: <EditProductPage />,
      },
      {
        path: '*',
        element: <NotFoundPage/>
      },
    ],
  },
]);