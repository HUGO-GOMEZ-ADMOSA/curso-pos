export interface Category {
  categoryId: number;
  name: string;
  description: string | null;
  auditCreateDate: string;
  state: number;
  stateCategory: string;
}

export interface CategoryByIdApi {
  isSuccess: boolean;
  data: Category | null;
  message: string;
}

export interface CategoryApi {
  isSuccess: boolean;
  data: {
    totalRecords: number;
    items: Category[];
  } | null;
  message: string;
}