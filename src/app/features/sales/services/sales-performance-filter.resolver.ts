import { inject } from '@angular/core';
import { SalesPerformanceFilter } from '../../../types/sales-performance-filter';
import { SalesService } from './sales.service';
import { ResolveFn } from '@angular/router';

export const salesPerformanceFilterResolver: ResolveFn<SalesPerformanceFilter> = (route, state) => {
  const salesService = inject(SalesService);

  return salesService.getSalesPerformanceFilters();
};
