
import { useState } from 'react';
import { FolderOpen, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type {LocalCategory} from '@/features/categories/api/category.api.types'


interface CategoriesTableProps {
  categories: readonly LocalCategory[];
  isFetching?: boolean;
  onEdit: (category: LocalCategory) => void;
  onDelete: (category: LocalCategory) => void;
}

function CategoryThumbnail({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-400"
        aria-label="No category image"
      >
        <FolderOpen className="h-4 w-4" aria-hidden="true" />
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

export function CategoriesTable({
  categories,
  isFetching = false,
  onEdit,
  onDelete,
}: CategoriesTableProps) {
  return (
    <div
      className={cn(
        'w-full overflow-x-auto transition-opacity',
        isFetching && 'opacity-70'
      )}
    >
      <Table className="min-w-[720px]">
        <TableHeader className="bg-slate-50/80">
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-20 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Image
            </TableHead>
            <TableHead className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Name
            </TableHead>
            <TableHead className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Slug
            </TableHead>
            <TableHead className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Description
            </TableHead>
            <TableHead className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {categories.map((category) => (
            <TableRow key={category.id} className="hover:bg-slate-50/70">
              <TableCell className="px-4 py-3">
                <CategoryThumbnail
                  key={category.image}
                  src={category.image}
                  alt={category.name}
                />
              </TableCell>

              <TableCell className="px-4 py-3 font-medium text-slate-900">
                {category.name}
              </TableCell>

              <TableCell className="px-4 py-3">
                <Badge
                  variant="secondary"
                  className="rounded-md border border-slate-200/80 bg-slate-100 font-mono text-xs font-normal text-slate-700"
                >
                  {category.slug}
                </Badge>
              </TableCell>

              <TableCell className="max-w-md px-4 py-3 text-sm text-slate-600">
                <p className="line-clamp-2">{category.description}</p>
              </TableCell>

              <TableCell className="px-4 py-3 text-right">
                <div className="inline-flex items-center justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(category)}
                    aria-label={`Edit ${category.name}`}
                    className="h-8 gap-1.5 border-slate-200 bg-white px-2.5 text-xs font-medium text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onDelete(category)}
                    aria-label={`Delete ${category.name}`}
                    className="h-8 gap-1.5 border-slate-200 bg-white px-2.5 text-xs font-medium text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}