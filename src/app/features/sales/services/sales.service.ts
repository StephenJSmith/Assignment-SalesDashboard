import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { SalesSummary } from '../../../types/sales-summary';
import { filter, map, Observable, of } from 'rxjs';
import { PagedResult } from '../../../types/paged-result';
import { Category } from '../../../types/category';
import { SalesPerformanceFilter } from '../../../types/sales-performance-filter';

@Injectable({
  providedIn: 'root',
})
export class SalesService {
  private http = inject(HttpClient);

  private readonly SalesPerformanceFiltersKey = 'sales-performance-filters';

  getSalesSummaries(): Observable<SalesSummary[]> {
    return this.http
      .get<SalesSummary[]>('api/sales')
      .pipe(
        map((salesSummaries) =>
          salesSummaries.sort((a, b) => a.name.localeCompare(b.name))
        ),
      );
  }

  getPagedResult(
    pageIndex: number, 
    pageSize: number,
  ): Observable<PagedResult<SalesSummary>> {
    return this.getSalesSummaries()
      .pipe(
        map(salesSummaries => {
          const items = [...salesSummaries].slice(
            pageIndex * pageSize,
            pageIndex * pageSize + pageSize
          );
          const totalCount = salesSummaries.length;

          const pageResult: PagedResult<SalesSummary> = {
            items,
            pageIndex,
            pageSize,
            totalCount,
          };

          return pageResult;
        })
      )
  }

  getFilteredPagedResult(
    pageIndex: number, 
    pageSize: number,
    isAllEmployees = true,
    isAllCategories = true,
    selectedEmployeeNames: string[] = [],
    selectedCategoryCodes: string[] = [],
    isAnySelectedCategoryMatching = true  // category matching can be ANY (true -> some) or ALL (false -> every)
  ): Observable<PagedResult<SalesSummary>> {
    if (isAllEmployees && isAllCategories) {
      return this.getPagedResult(pageIndex, pageSize);
    }
    
    return this.getSalesSummaries()
      .pipe(
        map(salesSummaries => {
          let filteredSales = [...salesSummaries];
          if (!isAllEmployees) {
            filteredSales = filteredSales.filter(salesSummary => 
              selectedEmployeeNames.includes(salesSummary.name));
          }

          if (!isAllCategories) {
            if (isAnySelectedCategoryMatching) {
            // Any category code selected
            filteredSales = filteredSales.filter(salesSummary =>
              salesSummary.categories.some(val => 
                selectedCategoryCodes.includes(val)));
            } else {
            // Every category code selected
            filteredSales = filteredSales.filter(salesSummary =>
              salesSummary.categories.every(val => 
                selectedCategoryCodes.includes(val)));
            }
          }

          const items = filteredSales.slice(
            pageIndex * pageSize,
            pageIndex * pageSize + pageSize
          );
          const totalCount = filteredSales.length;

          const pageResult: PagedResult<SalesSummary> = {
            items,
            pageIndex,
            pageSize,
            totalCount,
          };

          return pageResult;
        })
      )
  }

  getAllEmployeeNames(): Observable<string[]> {
    return this.getSalesSummaries()
      .pipe(
        map(salesSummaries => {
          return salesSummaries.map(salesSummary => salesSummary.name);
        })
      );
  }

  getAllCategories(): Observable<Category[]> {
    return this.http
      .get<Category[]>('api/categories')
      .pipe(
        map(categories => {
          return categories.sort((a, b) => a.name.localeCompare(b.name));
        })
      );
  }

  getSalesPerformanceFilters(): Observable<SalesPerformanceFilter> {
    const filter = localStorage.getItem(this.SalesPerformanceFiltersKey);
    if (filter) {
      return of(JSON.parse(filter));
    }

    return of({
      isAllEmployees: true,
      isAllCategories: true,
      selectedEmployeeNames: [],
      selectedCategoryCodes: [],
      canSaveFilters: false,
    });
  }

  saveSalesPerformanceFilters(    
    isAllEmployees = true,
    isAllCategories = true,
    selectedEmployeeNames: string[] = [],
    selectedCategoryCodes: string[] = []) {

    var filter: SalesPerformanceFilter = {
      isAllEmployees,
      isAllCategories,
      selectedEmployeeNames,
      selectedCategoryCodes,
      canSaveFilters: false,
    };

    localStorage.setItem(this.SalesPerformanceFiltersKey, JSON.stringify(filter));
  }
}
