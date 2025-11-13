export type SalesSummary = {
  name: string;
  region: string;
  total_sales: number;
  monthly_breakdown: Record<string, number>;
  categories: string[];
}

