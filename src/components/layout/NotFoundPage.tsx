// src/components/layout/NotFoundPage.tsx
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="not-found-title"
      className="flex min-h-[65vh] w-full items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        {/* أيقونة توضيحية */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>

        {/* شارة رمز الخطأ */}
        <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50/70 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
          404 Error
        </span>

        {/* العنوان والوصف */}
        <h1
          id="not-found-title"
          className="mt-3 text-2xl font-bold tracking-tight text-slate-900"
        >
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have
          been moved or the URL might be incorrect.
        </p>

        {/* أزرار التنقل */}
        <div className="mt-6 flex flex-col-reverse justify-center gap-2.5 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="gap-1.5 border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Go Back</span>
          </Button>

          <Link
            to="/products"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-blue-600 px-4 text-sm font-medium text-white shadow-2xs transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Products</span>
          </Link>
        </div>
      </div>
    </section>
  );
}