export interface TableColumn<T> {
  label: string;
  property: keyof T & string;
  type: 'text' | 'date' | 'badge';
  sort: string;
}

export interface TableAction {
  label: string;
  action: string;
}

export interface RowAction<T> {
  action: string;
  row: T;
}

export interface TableQuery {
  page: number;
  size: number;
  sort: string;
  order: 'asc' | 'desc';
}

export interface MenuItem {
  label: string;
  value: number | null;
  color: string;
}
export interface SearchOption {
  label: string;
  value: number;
  pattern: RegExp;
  message: string;
}

export interface SearchQuery {
  filter: number;
  text: string;
}
export interface DateRange {
  start: string;
  end: string;
}