import { Category } from '../../responses/category.response';
import { MenuItem, TableAction, TableColumn, TableQuery } from '../../shared/models/table.model';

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

export const categoryMenu: MenuItem[] = [
  { label: 'Todos', value: null, color: '#16324f' },
  { label: 'Activos', value: 1, color: '#2e9e54' },
  { label: 'Inactivos', value: 0, color: '#8a95a0' },
];

export const initialQuery: TableQuery = {
  page: 0,
  size: 10,
  sort: 'Name',
  order: 'asc',
};