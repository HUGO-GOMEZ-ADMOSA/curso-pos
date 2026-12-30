import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { Category } from '../../responses/category.response';
import { CategoryService } from '../../services/category.service';
import { DateFilter } from '../../shared/components/date-filter/date-filter';
import { ListMenu } from '../../shared/components/list-menu/list-menu';
import { ListTable } from '../../shared/components/list-table/list-table';
import { SearchBox } from '../../shared/components/search-box/search-box';
import { DateRange, RowAction, SearchQuery, TableQuery } from '../../shared/models/table.model';
import { AlertService } from '../../shared/services/alert.service';
import { CategoryManage } from '../category-manage/category-manage';
import {
  categoryActions,
  categoryColumns,
  categoryMenu,
  categorySearch,
  initialQuery,
} from './category-list.config';

@Component({
  selector: 'app-category-list',
  imports: [ListMenu, ListTable, MatButtonModule, SearchBox],
  templateUrl: './category-list.html',
  styleUrl: './category-list.scss',
})
export class CategoryList implements OnInit {
  private readonly categoryService = inject(CategoryService);
  private readonly alert = inject(AlertService);
  private readonly dialog = inject(MatDialog);

  protected readonly columns = categoryColumns;
  protected readonly actions = categoryActions;
  protected readonly menu = categoryMenu;
  protected readonly searchOptions = categorySearch;

  protected readonly categories = signal<Category[]>([]);
  protected readonly total = signal(0);
  protected readonly query = signal<TableQuery>(initialQuery);
  protected readonly stateFilter = signal<number | null>(null);
  protected readonly search = signal<SearchQuery>({ filter: 1, text: '' });
  protected readonly dates = signal<DateRange>({ start: '', end: '' });

  protected readonly datesLabel = computed(() => {
    const { start, end } = this.dates();
    return start ? `${this.format(start)} - ${this.format(end)}` : 'Fechas';
  });

  ngOnInit(): void {
    this.load(initialQuery);
  }

  protected load(query: TableQuery): void {
    this.query.set(query);
    const { filter, text } = this.search();

    this.categoryService
      .getAll({
        numPage: query.page + 1,
        numRecordsPage: query.size,
        order: query.order,
        sort: query.sort,
        stateFilter: this.stateFilter() ?? undefined,
        numFilter: text ? filter : undefined,
        textFilter: text || undefined,
        startDate: this.dates().start || undefined,
        endDate: this.dates().end || undefined,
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

  protected searchBy(search: SearchQuery): void {
    this.search.set(search);
    this.load({ ...this.query(), page: 0 });
  }

  protected openDates(): void {
    this.dialog
      .open<DateFilter, DateRange, DateRange>(DateFilter, { width: '460px', data: this.dates() })
      .afterClosed()
      .subscribe((range) => {
        if (!range) return;

        this.dates.set(range);
        this.load({ ...this.query(), page: 0 });
      });
  }

  protected openRegister(): void {
    this.openManage(null, 0);
  }

  protected rowClick(event: RowAction<Category>): void {
    switch (event.action) {
      case 'edit':
        this.openManage(event.row.categoryId, this.query().page);
        break;
      case 'remove':
        this.remove(event.row);
        break;
    }
  }

  private openManage(categoryId: number | null, page: number): void {
    this.dialog
      .open<CategoryManage, number | null, boolean>(CategoryManage, {
        width: '440px',
        disableClose: true,
        data: categoryId,
      })
      .afterClosed()
      .subscribe((saved) => {
        if (saved) this.load({ ...this.query(), page });
      });
  }

  private async remove(category: Category): Promise<void> {
    const confirmed = await this.alert.confirm(
      `¿Eliminar "${category.name}"?`,
      'La categoría dejará de aparecer en la lista.',
      'Sí, eliminar',
    );

    if (!confirmed) return;

    this.categoryService.remove(category.categoryId).subscribe({
      next: (response) => {
        if (response.isSuccess) {
          this.alert.success('Excelente', response.message);
        } else {
          this.alert.warn('Atención', response.message);
        }

        this.reloadAfterRemove();
      },
      error: () => {
        this.alert.error(
          'Sin conexión',
          'No se pudo eliminar la categoría. Revisa que la API y la base de datos estén encendidas.',
        );
      },
    });
  }

  private reloadAfterRemove(): void {
    const { page } = this.query();
    const wasLastRow = this.categories().length === 1;

    this.load({ ...this.query(), page: wasLastRow && page > 0 ? page - 1 : page });
  }

  private format(date: string): string {
    return date.split('-').reverse().join('/');
  }
}