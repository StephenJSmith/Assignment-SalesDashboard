import { Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';

@Injectable()
export class PaginatorIntl extends MatPaginatorIntl {
  override getRangeLabel = (index: number, pageSize: number, length: number): string => {
    const numberOfPages = Math.ceil(length / pageSize);
    const pageNumber = index + 1;
    const rangeBegin = index * pageSize + 1;
    const rangeEnd = Math.min(rangeBegin + pageSize - 1, length);

    return `${rangeBegin} to ${rangeEnd} of ${length}      Page ${pageNumber} of ${numberOfPages}`; 
  }
}