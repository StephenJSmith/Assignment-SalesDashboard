export type PagedResult<T> = {
  items: T[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
}
