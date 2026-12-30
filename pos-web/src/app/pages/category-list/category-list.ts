import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Category } from '../../responses/category.response';
import { CategoryService } from '../../services/category.service';
import { AlertService } from '../../shared/services/alert.service';

@Component({
  selector: 'app-category-list',
  imports: [DatePipe],
  templateUrl: './category-list.html',
  styleUrl: './category-list.scss',
})
export class CategoryList implements OnInit {
  private readonly categoryService = inject(CategoryService);
  private readonly alert = inject(AlertService);

  protected readonly categories = signal<Category[]>([]);
  protected readonly total = signal(0);

  ngOnInit(): void {
    this.categoryService
      .getAll({ numPage: 1, numRecordsPage: 50, order: 'asc', sort: 'Name' })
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
                    this.alert.error('Sin conexión', 'No se pudieron cargar las categorías. Revisa que la API y la base de datos estén encendidas.');
        },
      });
  }
}