export interface LocalCategory {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly description: string;
  readonly image: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface CreateCategoryPayload {
  readonly name: string;
  readonly slug: string;
  readonly description: string;
  readonly image: string;
}

export type UpdateCategoryPayload = CreateCategoryPayload;