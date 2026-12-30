import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ListCategoryRequest } from '../requests/category.request';
import { CategoryApi } from '../responses/category.response';
import { endpoint } from '../shared/apis/endpoint';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);

  getAll(request: ListCategoryRequest): Observable<CategoryApi> {
    const url = `${environment.api}${endpoint.LIST_CATEGORIES}`;

    return this.http.post<CategoryApi>(url, request);
  }
}