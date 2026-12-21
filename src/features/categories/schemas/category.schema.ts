
import { z } from 'zod';

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function createCategorySchema(takenSlugs: readonly string[]) {
  const normalizedTaken = new Set(
    takenSlugs.map((slug) => slug.trim().toLowerCase())
  );

  return z.object({
    name: z
      .string()
      .trim()
      .min(1, 'Category name is required.'),
    slug: z
      .string()
      .trim()
      .min(1, 'Slug is required.')
      .regex(
        SLUG_REGEX,
        'Slug must be lowercase words separated by single hyphens (e.g., wireless-headphones).'
      )
      .refine((value) => !normalizedTaken.has(value.toLowerCase()), {
        message: 'This slug is already used by another category.',
      }),
    description: z
      .string()
      .trim()
      .min(1, 'Description is required.'),
    image: z
      .string()
      .trim()
      .min(1, 'Image URL is required.')
      .refine(isValidHttpUrl, {
        message: 'Image URL must be a valid HTTP or HTTPS URL.',
      }),
  });
}

export type CategorySchema = ReturnType<typeof createCategorySchema>;
export type CategoryFormInput = z.input<CategorySchema>;
export type CategoryFormOutput = z.output<CategorySchema>;