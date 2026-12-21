import { createBrowserRouter,Navigate } from "react-router";
import { AdminLayout } from '@/components/layout/AdminLayout';
import { CreateProductPage } from '@/features/products/pages/CreateProductPage';
import { ProductsListPage } from '@/features/products/pages/ProductsListPage';
import { NotFoundPage } from "@/components/layout/NotFoundPage";
import { EditProductPage } from "@/features/products/pages/EditProductPage";
import {CategoriesPage} from '@/features/categories/pages/CategoriesPage'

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
        element: <CategoriesPage/>,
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