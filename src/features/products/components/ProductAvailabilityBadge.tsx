
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {getStatusBadgeClasses,getProductAvailabilityStatus} from '@/features/products/utils/product.formatters'

interface ProductAvailabilityBadgeProps {
  status?: string;
  className?: string;
}

export function ProductAvailabilityBadge({
  status,
  className,
}: ProductAvailabilityBadgeProps) {
  const resolvedStatus = getProductAvailabilityStatus(status)

  return (
    <Badge
      variant="outline"
      className={cn(
        'rounded-full font-medium',
        getStatusBadgeClasses(resolvedStatus),
        className
      )}
    >
      {resolvedStatus}
    </Badge>
  );
}