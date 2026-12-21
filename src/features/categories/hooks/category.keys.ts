export const categoryKeys = {
  all: ['local-categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
};