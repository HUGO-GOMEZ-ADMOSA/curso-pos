import { Component, inject, OnInit, signal } from '@angular/core';
import { Category } from '../../responses/category.response';
import { CategoryService } from '../../services/category.service';
import { ListMenu } from '../../shared/components/list-menu/list-menu';
import { ListTable } from '../../shared/components/list-table/list-table';
import { RowAction, TableQuery } from '../../shared/models/table.model';
import { AlertService } from '../../shared/services/alert.service';
import { categoryActions, categoryColumns, categoryMenu, initialQuery } from './category-list.config';

@Component({
  selector: 'app-category-list',
  imports: [ListMenu, ListTable],
  templateUrl: './category-list.html',
  styleUrl: './category-list.scss',
})
export class CategoryList implements OnInit {
  private readonly categoryService = inject(CategoryService);
  private readonly alert = inject(AlertService);

  protected readonly columns = categoryColumns;
  protected readonly actions = categoryActions;
  protected readonly menu = categoryMenu;

  protected readonly categories = signal<Category[]>([]);
  protected readonly total = signal(0);
  protected readonly query = signal<TableQuery>(initialQuery);
  protected readonly stateFilter = signal<number | null>(null);

  ngOnInit(): void {
    this.load(initialQuery);
  }

  protected load(query: TableQuery): void {
    this.query.set(query);

    this.categoryService
      .getAll({
        numPage: query.page + 1,
        numRecordsPage: query.size,
        order: query.order,
        sort: query.sort,
        stateFilter: this.stateFilter() ?? undefined,
      })
      .subscribe({
        next: (response) => {
          if (response.isSuccess && response.data) {
            this.categories.set(response.data.items);
            this.total.set(response.data.totalRecords);
          } else {
            this.alert.warn('Categorías', response.message);
          }
        },
        error: () => {
          this.alert.error(
            'Sin conexión',
            'No se pudieron cargar las categorías. Revisa que la API y la base de datos estén encendidas.',
          );
        },
      });
  }

  protected filterByState(state: number | null): void {
    this.stateFilter.set(state);
    this.load({ ...this.query(), page: 0 });
  }

  protected rowClick(event: RowAction<Category>): void {
    switch (event.action) {
      case 'edit':
        this.alert.warn('Editar', `Pronto podrás editar "${event.row.name}".`);
        break;
      case 'remove':
        this.alert.warn('Eliminar', `Pronto podrás eliminar "${event.row.name}".`);
        break;
    }
  }
}