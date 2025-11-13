import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Inject,
  signal,
} from '@angular/core';
import { Category } from '../../../types/category';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogConfig,
  MatDialogContent,
  MatDialogRef,
  MatDialogActions,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { SalesPerformanceFilter } from '../../../types/sales-performance-filter';
import { MatTableModule } from '@angular/material/table';
import { MatCheckbox } from '@angular/material/checkbox';
import { SelectionModel } from '@angular/cdk/collections';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-sales-performance-filters-dialog',
  imports: [
    MatDialogContent,
    MatDialogActions,
    MatButtonModule,
    MatTableModule,
    MatCheckbox,
    MatIcon,
    MatDialogTitle,
  ],
  templateUrl: './sales-performance-filters-dialog.component.html',
  styleUrl: './sales-performance-filters-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesPerformanceFiltersDialogComponent {
  private dialogRef = inject(
    MatDialogRef<SalesPerformanceFiltersDialogComponent>
  );

  protected employeesDataSource: string[] = [];
  protected categoriesDataSource: Category[] = [];

  protected employeesDisplayedColumns: string[] = ['name'];

  protected categoriesDisplayedColumns: string[] = ['category'];
  protected employeesSelection = new SelectionModel<string>(true, []);
  protected categoriesSelection = new SelectionModel<Category>(true, []);
  protected isDirty = signal(false);

  constructor(
    @Inject(MAT_DIALOG_DATA)
    private data: SalesPerformanceFiltersDialogData
  ) {
    this.initialiseFromDialogData(data);
    this.employeesSelection.changed.subscribe(() => this.setDirty());
    this.categoriesSelection.changed.subscribe(() => this.setDirty());
    this.dialogRef.disableClose = false;
  }

  private setDirty() {
    this.isDirty.set(true);
    this.dialogRef.disableClose = true;
  }

  private initialiseFromDialogData(data: SalesPerformanceFiltersDialogData) {
    this.employeesDataSource = data.employeeNames;
    this.categoriesDataSource = data.categories;

    const selectedEmployees = data.isAllEmployees
      ? [...data.employeeNames]
      : data.employeeNames.filter((employeeName) =>
          data.selectedEmployeeNames.includes(employeeName)
        );
    this.employeesSelection.select(...selectedEmployees);

    const selectedCategories = data.isAllCategories
      ? [...data.categories]
      : data.categories.filter((category) =>
          data.selectedCategoryCodes.includes(category.code)
        );
    this.categoriesSelection.select(...selectedCategories);
  }

  protected isAllEmployeesSelected() {
    return (
      this.employeesSelection.hasValue() &&
      this.employeesSelection.selected.length ===
        this.employeesDataSource.length
    );
  }

  protected isSomeEmployeesSelected() {
    return (
      this.employeesSelection.hasValue() &&
      this.employeesSelection.selected.length < this.employeesDataSource.length
    );
  }

  protected isAllCategoriesSelected() {
    return (
      this.categoriesSelection.hasValue() &&
      this.categoriesSelection.selected.length ===
        this.categoriesDataSource.length
    );
  }

  protected isSomeCategoriesSelected() {
    return (
      this.categoriesSelection.hasValue() &&
      this.categoriesSelection.selected.length <
        this.categoriesDataSource.length
    );
  }

  protected onToggleAllEmployees() {
    if (this.isAllEmployeesSelected()) {
      this.employeesSelection.clear();
    } else {
      this.employeesSelection.select(...this.data.employeeNames);
    }
  }

  protected onEmployeeToggled(employeeName: string) {
    this.employeesSelection.toggle(employeeName);
  }

  protected onToggleAllCategories() {
    if (this.isAllCategoriesSelected()) {
      this.categoriesSelection.clear();
    } else {
      this.categoriesSelection.select(...this.data.categories);
    }
  }

  protected onCategoryToggled(category: Category) {
    this.categoriesSelection.toggle(category);
  }

  protected onClose() {
    this.dialogRef.close();
  }

  protected onSaveFilters() {
    var response = this.getSalesPerformanceFilter();
    response.canSaveFilters = true;

    this.dialogRef.close(response);
  }

  protected onApplyFilters() {
    var response = this.getSalesPerformanceFilter();

    this.dialogRef.close(response);
  }

  private getSalesPerformanceFilter(): SalesPerformanceFilter {
    return {
      isAllEmployees: this.isAllEmployeesSelected(),
      isAllCategories: this.isAllCategoriesSelected(),
      selectedEmployeeNames: this.isAllEmployeesSelected()
        ? []
        : this.employeesSelection.selected,
      selectedCategoryCodes: this.isAllCategoriesSelected()
        ? []
        : this.categoriesSelection.selected.map((category) => category.code),
      canSaveFilters: false,
    };
  }
}

export const openSalesPerformanceFiltersDialog = (
  dialog: MatDialog,
  data: SalesPerformanceFiltersDialogData
) => {
  const config = new MatDialogConfig();
  config.autoFocus = true;
  config.panelClass = 'modal-panel';
  config.backdropClass = 'backdrop-modal-panel';
  config.position = { top: '180px', left: '100px' };
  config.width = '1200px';
  config.height = '564px';

  config.data = data;

  const dialogRef = dialog.open(SalesPerformanceFiltersDialogComponent, config);

  return dialogRef.afterClosed();
};

export type SalesPerformanceFiltersDialogData = {
  isAllEmployees: boolean;
  isAllCategories: boolean;
  selectedEmployeeNames: string[];
  selectedCategoryCodes: string[];
  canSaveFilters: boolean;
  employeeNames: string[];
  categories: Category[];
};
