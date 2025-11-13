import { Component, ChangeDetectionStrategy, computed, inject, OnInit, signal, viewChild } from '@angular/core';
import { SalesService } from './services/sales.service';
import { filter, finalize, tap } from 'rxjs';
import { SalesSummary } from '../../types/sales-summary';
import { CurrencyPipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import {
  MatPaginator,
  MatPaginatorIntl,
  MatPaginatorModule,
  PageEvent,
} from '@angular/material/paginator';
import { PagedResult } from '../../types/paged-result';
import { PaginatorIntl } from './services/paginator-intl.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Category } from '../../types/category';
import { ActivatedRoute } from '@angular/router';
import { SalesPerformanceFilter } from '../../types/sales-performance-filter';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { openSalesPerformanceFiltersDialog, SalesPerformanceFiltersDialogData } from './sales-performance-filters-dialog/sales-performance-filters-dialog.component';

const emptyPagedResult: PagedResult<SalesSummary> = {
  items: [],
  pageIndex: 0,
  pageSize: 0,
  totalCount: 0,
}

const defaultSalesPerformanceFilter: SalesPerformanceFilter = {
  isAllEmployees: true,
  isAllCategories: true,
  selectedEmployeeNames: [],
  selectedCategoryCodes: [],
  canSaveFilters: false,
}

@Component({
  selector: 'app-sales',
  imports: [
    MatTableModule,
    MatProgressSpinner,
    MatPaginatorModule,
    MatFormFieldModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIcon,
    CurrencyPipe,
    FormsModule,
  ],
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.scss',
  providers: [{ provide: MatPaginatorIntl, useClass: PaginatorIntl }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesComponent implements OnInit {
  private salesService = inject(SalesService);
  private route = inject(ActivatedRoute);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  protected readonly paginator = viewChild<MatPaginator>('paginator');

  // Constants
  protected readonly pageSize = 16;
  protected readonly isAnySelectedCategoryMatching = true;  // category matching can be ANY (true -> some) or ALL (false -> every)
  protected readonly displayedColumns: string[] = [
    'name',
    'region',
    'categories',
    'jan',
    'feb',
    'mar',
    'apr',
    'may',
    'jun',
    'jul',
    'aug',
    'sep',
    'oct',
    'nov',
    'dec',
    'total_sales',
  ];

  private salesPerformanceFilter =  signal<SalesPerformanceFilter>(defaultSalesPerformanceFilter);
  protected pagedResult = signal<PagedResult<SalesSummary>>(emptyPagedResult);
  protected isLoading = signal(false);
  protected isFirstPageLoaded = signal(false);
  protected categories = signal<Category[]>([]);
  protected employeeNames = signal<string[]>([]);

  protected tableDataSource = computed(() => this.pagedResult().items);
  protected tableLength = computed(() => this.pagedResult().totalCount);
  protected isAllEmployeesAndCategoriesSelected = computed(() => 
    this.salesPerformanceFilter().isAllEmployees 
      && this.salesPerformanceFilter().isAllCategories
  );
  protected isNoEmployeesSelected = computed(() => 
    !this.salesPerformanceFilter().isAllEmployees
      && this.salesPerformanceFilter().selectedEmployeeNames.length === 0);
  protected isNoCategoriesSelected = computed(() => 
    !this.salesPerformanceFilter().isAllCategories
      && this.salesPerformanceFilter().selectedCategoryCodes.length === 0);

  protected canDisplayData = computed(() => 
    this.tableDataSource().length > 0);
  protected canDisplayNoDataMessage = computed(() => 
    this.tableDataSource().length === 0 && this.isFirstPageLoaded() && !this.isLoading());
  protected canDisplaySpinner = computed(() => this.isLoading());

  ngOnInit(): void {
    this.getResolvedSalesPerformanceFilter();
    this.getAllCategories();
    this.getAllEmployeeNames();
    this.getPagedResult();
  }

  onPageChanged(event: PageEvent) {
    this.getPagedResult();
  }

  onOpenFiltersDialog(){
    const data: SalesPerformanceFiltersDialogData = {
      isAllEmployees: this.salesPerformanceFilter().isAllEmployees,
      isAllCategories: this.salesPerformanceFilter().isAllCategories,
      selectedEmployeeNames: this.salesPerformanceFilter().selectedEmployeeNames,
      selectedCategoryCodes: this.salesPerformanceFilter().selectedCategoryCodes,
      canSaveFilters: false,
      employeeNames: this.employeeNames(),
      categories: this.categories(),
    }
    
    openSalesPerformanceFiltersDialog(this.dialog, data)
      .pipe(
        filter(val => !!val)
      )
      .subscribe((salesPerformanceFilter: SalesPerformanceFilter) => {
        this.salesPerformanceFilter.set(salesPerformanceFilter);
        this.applySalesPerformanceFilters();
      });
  }

  private applySalesPerformanceFilters() {
    this.applyFilters();

    if (this.salesPerformanceFilter().canSaveFilters) {
      this.saveFilters();
    }
  }

  private saveFilters() {
    try {
      this.salesService.saveSalesPerformanceFilters(
        this.salesPerformanceFilter().isAllEmployees,
        this.salesPerformanceFilter().isAllCategories,
        this.salesPerformanceFilter().selectedEmployeeNames,
        this.salesPerformanceFilter().selectedCategoryCodes,
      );
    } catch (error) {
      const message = 'Unable to save filters. Try again later. If problem persists, please contact support.';
      this.snackBar.open(message, 'Dismiss');
    }
  }

  private applyFilters() {
    if (this.isNoEmployeesSelected() || this.isNoCategoriesSelected()) {
      this.pagedResult.set(emptyPagedResult)
    }
    else {
      this.getPagedResult();
    }
  }

  private getResolvedSalesPerformanceFilter() {
    this.salesPerformanceFilter.set(this.route.snapshot.data['salesPerformanceFilter']);
  }

  private getAllEmployeeNames() {
    this.isLoading.set(true);
    this.salesService
      .getAllEmployeeNames()
      .pipe(
        tap(
          employeeNames => (this.employeeNames.set(employeeNames))
        ),
        finalize(() => this.isLoading.set(false))
      )
      .subscribe();
  }

  private getAllCategories() {
    this.isLoading.set(true);
    this.salesService
      .getAllCategories()
      .pipe(
        tap(
          categories => this.categories.set(categories),          
        ),
        finalize(() => this.isLoading.set(false))
      )
      .subscribe();
  }

  private getPagedResult() {
    this.isLoading.set(true);

    const pageIndex = this.paginator()?.pageIndex ?? 0;

    if (this.isAllEmployeesAndCategoriesSelected()) {
      this.salesService
        .getPagedResult(pageIndex, this.pageSize)
        .pipe(
          tap((pagedResults) => (this.pagedResult.set(pagedResults))),
           finalize(() => {
            this.isLoading.set(false);
            this.isFirstPageLoaded.set(true);
          })
        )
        .subscribe();
    } else {
      this.salesService
        .getFilteredPagedResult(
          pageIndex, 
          this.pageSize, 
          this.salesPerformanceFilter().isAllEmployees, 
          this.salesPerformanceFilter().isAllCategories,  
          this.salesPerformanceFilter().selectedEmployeeNames, 
          this.salesPerformanceFilter().selectedCategoryCodes,
          this.isAnySelectedCategoryMatching)
        .pipe(
          tap((pagedResults) => (this.pagedResult.set(pagedResults))),
           finalize(() => {
            this.isLoading.set(false);
            this.isFirstPageLoaded.set(true);
          })
        )
        .subscribe();
    }
  }
}
