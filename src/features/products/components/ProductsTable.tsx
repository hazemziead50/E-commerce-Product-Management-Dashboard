
import { useState } from 'react';
import { ImageOff, Pencil, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ProductAvailabilityBadge } from './ProductAvailabilityBadge';
import { cn } from '@/lib/utils';
import type { Product } from '../api/products.api.types';
import {formatProductPrice,} from '../utils/product.formatters';

interface ProductsTableProps {
  products: readonly Product[];
  isFetching?: boolean;
}

function ProductThumbnail({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-400"
        aria-label="No product image"
      >
        <ImageOff className="h-4 w-4" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className="h-11 w-11 shrink-0 rounded-lg border border-slate-200 bg-slate-50 object-cover"
    />
  );
}

export function ProductsTable({
  products,
  isFetching = false,
}: ProductsTableProps) {
  return (
    <div
      className={cn(
        'w-full overflow-x-auto transition-opacity',
        isFetching && 'opacity-70'
      )}
    >
      <Table className="min-w-[780px]">
        <TableHeader className="bg-slate-50/80">
          <TableRow className="hover:bg-transparent">
            <TableHead className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Product
            </TableHead>
            <TableHead className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Category
            </TableHead>
            <TableHead className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Price
            </TableHead>
            <TableHead className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Stock
            </TableHead>
            <TableHead className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Rating
            </TableHead>
            <TableHead className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Status
            </TableHead>
            <TableHead className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.map((product) => {
          

            return (
              <TableRow key={product.id} className="hover:bg-slate-50/70">
                <TableCell className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <ProductThumbnail
                      key={product.thumbnail}
                      src={product.thumbnail}
                      alt={product.title}
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">
                        {product.title}
                      </p>
                      {product.brand && (
                        <p className="truncate text-xs text-slate-500">
                          {product.brand}
                        </p>
                      )}
                    </div>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3">
                  <Badge
                    variant="outline"
                    className="border-slate-200 bg-slate-50 font-medium capitalize text-slate-700"
                  >
                    {product.category}
                  </Badge>
                </TableCell>

                <TableCell className="px-4 py-3 font-medium text-slate-900">
                  {formatProductPrice(product.price)}
                </TableCell>

                <TableCell className="px-4 py-3 text-slate-600">
                  {product.stock}
                </TableCell>

                <TableCell className="px-4 py-3">
                  <div className="inline-flex items-center gap-1 text-slate-700">
                    <Star
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                    <span>{product.rating.toFixed(1)}</span>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3">
                  <ProductAvailabilityBadge status={product.availabilityStatus} />
                </TableCell>

                <TableCell className="px-4 py-3 text-right">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled
                    title="Edit product (Available in Phase 2)"
                    aria-label={`Edit ${product.title} (Available in Phase 2)`}
                    className="h-8 gap-1.5 text-slate-500"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}