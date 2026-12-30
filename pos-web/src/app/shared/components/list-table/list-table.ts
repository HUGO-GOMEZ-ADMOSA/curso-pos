import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorIntl, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { RowAction, TableAction, TableColumn, TableQuery } from '../../models/table.model';
import { PaginatorEs } from '../../services/paginator-es';

@Component({
  selector: 'app-list-table',
  imports: [DatePipe, MatButtonModule, MatPaginatorModule, MatSortModule, MatTableModule],
  providers: [{ provide: MatPaginatorIntl, useClass: PaginatorEs }],
  templateUrl: './list-table.html',
  styleUrl: './list-table.scss',
})
export class ListTable<T> {
  readonly columns = input.required<TableColumn<T>[]>();
  readonly actions = input<TableAction[]>([]);
  readonly rows = input.required<T[]>();
  readonly total = input.required<number>();
  readonly query = input.required<TableQuery>();

  readonly queryChange = output<TableQuery>();
  readonly rowClick = output<RowAction<T>>();

  protected readonly visibleColumns = computed(() => {
    const names: string[] = this.columns().map((column) => column.property);
    return this.actions().length > 0 ? [...names, 'actions'] : names;
  });

  protected changePage(event: PageEvent): void {
    this.queryChange.emit({ ...this.query(), page: event.pageIndex, size: event.pageSize });
  }

  protected changeSort(event: Sort): void {
    this.queryChange.emit({
      ...this.query(),
      page: 0,
      sort: event.active,
      order: event.direction === 'desc' ? 'desc' : 'asc',
    });
  }
}