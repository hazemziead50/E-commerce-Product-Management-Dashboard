
import { STORAGE_KEYS } from '@/config/constants';
import type {
  CreateCategoryPayload,
  LocalCategory,
  UpdateCategoryPayload,
} from './category.api.types';

const MOCK_LATENCY_MS = 200;

const INITIAL_CATEGORIES_SEED: readonly LocalCategory[] = [
  {
    id: 'cat-seed-wireless-headphones',
    name: 'Wireless Headphones',
    slug: 'wireless-headphones',
    description:
      'Bluetooth headphones with high-quality audio and long battery life.',
    image:
      'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20AirPods%20Max%20Silver/thumbnail.png',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'cat-seed-desk-lamp',
    name: 'Desk Lamp',
    slug: 'desk-lamp',
    description: 'Modern, adjustable LED desk lamp for home or office.',
    image:
      'https://cdn.dummyjson.com/products/images/home-decoration/Decoration%20Swing/thumbnail.png',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'cat-seed-mechanical-keyboard',
    name: 'Mechanical Keyboard',
    slug: 'mechanical-keyboard',
    description:
      'Durable mechanical keyboard with responsive switches and custom lighting.',
    image:
      'https://cdn.dummyjson.com/products/images/laptops/Apple%20MacBook%20Pro%2014%20Inch%20Space%20Grey/thumbnail.png',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
];

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

// Verifying data integrity during operation
function isValidLocalCategory(item: unknown): item is LocalCategory {
  if (typeof item !== 'object' || item === null) return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.slug === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.image === 'string' &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

function readCategoriesFromStorage(): LocalCategory[] {
  const raw = window.localStorage.getItem(STORAGE_KEYS.CATEGORIES);

  if (raw === null) {
    const seeded = [...INITIAL_CATEGORIES_SEED];
    writeCategoriesToStorage(seeded);
    return seeded;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error('Corrupted categories storage format.');
    }
    return parsed.filter(isValidLocalCategory);
  } catch {
    throw new Error('Failed to read local categories from browser storage.');
  }
}

function writeCategoriesToStorage(categories: readonly LocalCategory[]): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEYS.CATEGORIES,
      JSON.stringify(categories)
    );
  } catch {
    throw new Error('Failed to save categories to browser storage.');
  }
}

// Generating unique identifiers for categories
function createStableId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `cat-${crypto.randomUUID()}`;
  }
  //Fallback
  return `cat-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export async function listLocalCategories(): Promise<LocalCategory[]> {
  await wait(MOCK_LATENCY_MS);
  return readCategoriesFromStorage();
}

export async function createLocalCategory(
  payload: CreateCategoryPayload
): Promise<LocalCategory> {
  await wait(MOCK_LATENCY_MS);
  const current = readCategoriesFromStorage();

  const normalizedSlug = payload.slug.trim().toLowerCase();
  const isDuplicateSlug = current.some(
    (item) => item.slug.toLowerCase() === normalizedSlug
  );
  if (isDuplicateSlug) {
    throw new Error(`Slug "${normalizedSlug}" is already in use.`);
  }

  const now = new Date().toISOString();
  const newCategory: LocalCategory = {
    id: createStableId(),
    name: payload.name.trim(),
    slug: normalizedSlug,
    description: payload.description.trim(),
    image: payload.image.trim(),
    createdAt: now,
    updatedAt: now,
  };

  writeCategoriesToStorage([newCategory, ...current]);
  return newCategory;
}

export async function updateLocalCategory(
  id: string,
  payload: UpdateCategoryPayload
): Promise<LocalCategory> {
  await wait(MOCK_LATENCY_MS);
  const current = readCategoriesFromStorage();

  const targetIndex = current.findIndex((item) => item.id === id);
  if (targetIndex === -1) {
    throw new Error('Category not found. It may have already been deleted.');
  }

  const normalizedSlug = payload.slug.trim().toLowerCase();
  const isDuplicateSlug = current.some(
    (item) => item.id !== id && item.slug.toLowerCase() === normalizedSlug
  );
  if (isDuplicateSlug) {
    throw new Error(`Slug "${normalizedSlug}" is already in use.`);
  }

  const existing = current[targetIndex];
  const updatedCategory: LocalCategory = {
    ...existing,
    name: payload.name.trim(),
    slug: normalizedSlug,
    description: payload.description.trim(),
    image: payload.image.trim(),
    updatedAt: new Date().toISOString(),
  };

  const nextCategories = current.map((item, idx) =>
    idx === targetIndex ? updatedCategory : item
  );
  writeCategoriesToStorage(nextCategories);
  return updatedCategory;
}

export async function deleteLocalCategory(id: string): Promise<void> {
  await wait(MOCK_LATENCY_MS);
  const current = readCategoriesFromStorage();

  const exists = current.some((item) => item.id === id);
  if (!exists) {
    throw new Error('Category not found.');
  }

  const nextCategories = current.filter((item) => item.id !== id);
  writeCategoriesToStorage(nextCategories);
}