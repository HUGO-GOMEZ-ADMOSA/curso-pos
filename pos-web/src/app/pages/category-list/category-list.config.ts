import { Category } from '../../responses/category.response';
import { TableAction, TableColumn, TableQuery } from '../../shared/models/table.model';

export const categoryColumns: TableColumn<Category>[] = [
  { label: 'Nombre', property: 'name', type: 'text', sort: 'Name' },
  { label: 'Descripción', property: 'description', type: 'text', sort: 'Description' },
  { label: 'Fecha de creación', property: 'auditCreateDate', type: 'date', sort: 'AuditCreateDate' },
  { label: 'Estado', property: 'stateCategory', type: 'badge', sort: 'State' },
];

export const categoryActions: TableAction[] = [
  { label: 'Editar', action: 'edit' },
  { label: 'Eliminar', action: 'remove' },
];

export const initialQuery: TableQuery = {
  page: 0,
  size: 10,
  sort: 'Name',
  order: 'asc',
};