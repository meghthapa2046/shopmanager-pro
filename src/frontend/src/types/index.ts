export type UserRole = "admin" | "manager" | "storeKeeper";

export type TransactionType =
  | "sale"
  | "purchase"
  | "sale_return"
  | "purchase_return";
export type TransactionStatus = "pending" | "completed" | "cancelled";
export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  unit: string;
  purchasePrice: number;
  salePrice: number;
  quantity: number;
  lowStockThreshold: number;
  supplierId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Transaction {
  id: string;
  invoiceNumber: string;
  type: TransactionType;
  partyId: string;
  partyName: string;
  partyType: "customer" | "supplier";
  items: TransactionItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paid: number;
  balance: number;
  status: TransactionStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  totalPurchases: number;
  totalPaid: number;
  balance: number;
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  totalPurchases: number;
  totalPaid: number;
  balance: number;
  createdAt: string;
}

export interface StockAdjustment {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  previousQty: number;
  adjustedQty: number;
  newQty: number;
  reason: string;
  adjustedBy: string;
  createdAt: string;
}

export type StaffRole = "admin" | "manager" | "storekeeper" | "cashier";

export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: StaffRole;
  department: string;
  salary: number;
  joinDate: string;
  status: "active" | "inactive";
  address: string;
}

export type ExpenseCategory =
  | "rent"
  | "utilities"
  | "salaries"
  | "maintenance"
  | "marketing"
  | "logistics"
  | "other";

export interface Expense {
  id: string;
  title: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
  notes: string;
  createdBy: string;
}

export interface DashboardMetrics {
  totalSales: number;
  totalPurchases: number;
  profit: number;
  totalProducts: number;
  lowStockCount: number;
  pendingOrders: number;
  totalCustomers: number;
  totalSuppliers: number;
}

// Payroll types
export type PayrollStatus = "paid" | "pending" | "processing";

export interface PayrollRecord {
  id: string;
  staffId: string;
  staffName: string;
  role: StaffRole;
  department: string;
  month: string; // "2024-04"
  baseSalary: number;
  bonus: number;
  deductions: number;
  netPay: number;
  status: PayrollStatus;
  paidAt?: string;
  notes: string;
}

// Loyalty types
export type LoyaltyTransactionType =
  | "earn"
  | "redeem"
  | "adjustment"
  | "expire";

export interface LoyaltyTransaction {
  id: string;
  customerId: string;
  customerName: string;
  type: LoyaltyTransactionType;
  points: number;
  balance: number; // points balance after this transaction
  referenceId?: string; // linked invoice/sale
  description: string;
  createdAt: string;
  createdBy: string;
}

export interface LoyaltyBalance {
  customerId: string;
  customerName: string;
  totalEarned: number;
  totalRedeemed: number;
  currentBalance: number;
  tier: "bronze" | "silver" | "gold" | "platinum";
  memberSince: string;
}
