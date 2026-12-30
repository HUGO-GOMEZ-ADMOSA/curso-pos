export interface ListCategoryRequest {
  numPage: number;
  numRecordsPage: number;
  order: 'asc' | 'desc';
  sort: string;
  numFilter?: number;
  textFilter?: string;
  stateFilter?: number;
  startDate?: string;
  endDate?: string;
}

export interface CategoryRequest {
  name: string;
  description: string;
  state: number;
}