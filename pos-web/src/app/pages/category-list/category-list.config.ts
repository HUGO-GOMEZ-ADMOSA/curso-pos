import { Category } from '../../responses/category.response';
import { MenuItem, SearchOption, TableAction, TableColumn, TableQuery } from '../../shared/models/table.model';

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

export const categorySearch: SearchOption[] = [
  {
    label: 'Nombre',
    value: 1,
    pattern: /^[\p{L} ]+$/u,
    message: 'En el nombre solo se permiten letras.',
  },
  {
    label: 'Descripción',
    value: 2,
    pattern: /^[\p{L}\p{N} .,]+$/u,
    message: 'En la descripción solo se permiten letras y números.',
  },
];

export const initialQuery: TableQuery = {
  page: 0,
  size: 10,
  sort: 'Name',
  order: 'asc',
};