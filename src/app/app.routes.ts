import { Routes } from '@angular/router';
import { SalesComponent } from './features/sales/sales.component';
import { salesPerformanceFilterResolver } from './features/sales/services/sales-performance-filter.resolver';

export const routes: Routes = [
  { path: '', 
    component: SalesComponent,
    resolve: { salesPerformanceFilter: salesPerformanceFilterResolver },
   },
];
