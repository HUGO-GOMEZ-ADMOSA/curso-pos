import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CategoryRequest, ListCategoryRequest } from '../requests/category.request';
import { ApiResponse } from '../responses/api.response';
import { CategoryApi } from '../responses/category.response';
import { endpoint } from '../shared/apis/endpoint';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);

  getAll(request: ListCategoryRequest): Observable<CategoryApi> {
    const url = `${environment.api}${endpoint.LIST_CATEGORIES}`;

    return this.http.post<CategoryApi>(url, request);
  }

  register(category: CategoryRequest): Observable<ApiResponse> {
    const url = `${environment.api}${endpoint.CATEGORY_REGISTER}`;

    return this.http.post<ApiResponse>(url, category);
  }
}