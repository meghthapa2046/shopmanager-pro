import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface LoyaltyTransaction {
    id: EntityId;
    createdAt: Timestamp;
    customerId: EntityId;
    points: bigint;
    reason: string;
}
export interface CreateTransactionArgs {
    status: TransactionStatus;
    total: bigint;
    notes: string;
    discount: bigint;
    txType: TransactionType;
    customerId?: EntityId;
    items: Array<TransactionItem>;
    supplierId?: EntityId;
    subtotal: bigint;
}
export type EntityId = bigint;
export interface SalesSummary {
    totalSales: bigint;
    totalReturns: bigint;
    totalRevenue: bigint;
    totalDiscount: bigint;
}
export interface StockAdjustment {
    id: EntityId;
    date: Timestamp;
    productId: EntityId;
    quantity: bigint;
    adjustmentType: AdjustmentType;
    reason: string;
}
export interface CreateCustomerArgs {
    name: string;
    email: string;
    address: string;
    phone: string;
}
export interface Transaction {
    id: EntityId;
    status: TransactionStatus;
    total: bigint;
    date: Timestamp;
    notes: string;
    discount: bigint;
    txType: TransactionType;
    customerId?: EntityId;
    items: Array<TransactionItem>;
    supplierId?: EntityId;
    subtotal: bigint;
}
export interface Staff {
    id: EntityId;
    status: StaffStatus;
    salary: bigint;
    joinDate: Timestamp;
    name: string;
    role: StaffRole;
    email: string;
    phone: string;
    department: string;
}
export interface UpdateExpenseArgs {
    id: EntityId;
    description: string;
    category: string;
    amount: bigint;
}
export interface CreatePayrollRecordArgs {
    staffId: EntityId;
    period: string;
    note: string;
    amount: bigint;
}
export interface UpdateCustomerArgs {
    id: EntityId;
    name: string;
    email: string;
    address: string;
    phone: string;
}
export interface CreateProductArgs {
    sku: string;
    status: ProductStatus;
    name: string;
    stock: bigint;
    category: string;
    price: bigint;
    reorderLevel: bigint;
    costPrice: bigint;
}
export interface CreateStockAdjustmentArgs {
    productId: EntityId;
    quantity: bigint;
    adjustmentType: AdjustmentType;
    reason: string;
}
export interface CreateLoyaltyTransactionArgs {
    customerId: EntityId;
    points: bigint;
    reason: string;
}
export interface CreateExpenseArgs {
    description: string;
    category: string;
    amount: bigint;
}
export interface CreateStaffArgs {
    salary: bigint;
    name: string;
    role: StaffRole;
    email: string;
    phone: string;
    department: string;
}
export interface TransactionItem {
    total: bigint;
    productId: EntityId;
    productName: string;
    quantity: bigint;
    unitPrice: bigint;
}
export interface ProfitLoss {
    grossProfit: bigint;
    totalCost: bigint;
    totalExpenses: bigint;
    totalRevenue: bigint;
    netProfit: bigint;
}
export interface PayrollRecord {
    id: EntityId;
    staffId: EntityId;
    period: string;
    note: string;
    amount: bigint;
    paidAt: Timestamp;
}
export interface Expense {
    id: EntityId;
    date: Timestamp;
    description: string;
    category: string;
    amount: bigint;
}
export interface Customer {
    id: EntityId;
    balance: bigint;
    name: string;
    email: string;
    loyaltyPoints: bigint;
    totalPurchases: bigint;
    address: string;
    phone: string;
}
export interface UpdateProductArgs {
    id: EntityId;
    sku: string;
    status: ProductStatus;
    name: string;
    category: string;
    price: bigint;
    reorderLevel: bigint;
    costPrice: bigint;
}
export interface UpdateSupplierArgs {
    id: EntityId;
    name: string;
    email: string;
    address: string;
    phone: string;
}
export interface CreateSupplierArgs {
    name: string;
    email: string;
    address: string;
    phone: string;
}
export interface UpdateTransactionStatusArgs {
    id: EntityId;
    status: TransactionStatus;
}
export interface UpdateStaffArgs {
    id: EntityId;
    status: StaffStatus;
    salary: bigint;
    name: string;
    role: StaffRole;
    email: string;
    phone: string;
    department: string;
}
export interface Supplier {
    id: EntityId;
    balance: bigint;
    name: string;
    email: string;
    totalSupplied: bigint;
    address: string;
    phone: string;
}
export interface InventoryReportItem {
    stockValue: bigint;
    product: Product;
}
export interface PurchaseSummary {
    totalCost: bigint;
    totalPurchases: bigint;
    totalReturns: bigint;
    totalDiscount: bigint;
}
export interface Product {
    id: EntityId;
    sku: string;
    status: ProductStatus;
    name: string;
    stock: bigint;
    category: string;
    price: bigint;
    reorderLevel: bigint;
    costPrice: bigint;
}
export enum AdjustmentType {
    in_ = "in",
    out = "out",
    correction = "correction"
}
export enum ProductStatus {
    active = "active",
    discontinued = "discontinued",
    inactive = "inactive"
}
export enum StaffRole {
    manager = "manager",
    admin = "admin",
    storeKeeper = "storeKeeper"
}
export enum StaffStatus {
    active = "active",
    inactive = "inactive"
}
export enum TransactionStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed"
}
export enum TransactionType {
    saleReturn = "saleReturn",
    sale = "sale",
    purchaseReturn = "purchaseReturn",
    purchase = "purchase"
}
export interface backendInterface {
    createCustomer(args: CreateCustomerArgs): Promise<Customer>;
    createExpense(args: CreateExpenseArgs): Promise<Expense>;
    createLoyaltyTransaction(args: CreateLoyaltyTransactionArgs): Promise<LoyaltyTransaction>;
    createPayrollRecord(args: CreatePayrollRecordArgs): Promise<PayrollRecord>;
    createProduct(args: CreateProductArgs): Promise<Product>;
    createStaff(args: CreateStaffArgs): Promise<Staff>;
    createStockAdjustment(args: CreateStockAdjustmentArgs): Promise<StockAdjustment | null>;
    createSupplier(args: CreateSupplierArgs): Promise<Supplier>;
    createTransaction(args: CreateTransactionArgs): Promise<Transaction>;
    deleteCustomer(id: EntityId): Promise<boolean>;
    deleteExpense(id: EntityId): Promise<boolean>;
    deleteProduct(id: EntityId): Promise<boolean>;
    deleteStaff(id: EntityId): Promise<boolean>;
    deleteSupplier(id: EntityId): Promise<boolean>;
    deleteTransaction(id: EntityId): Promise<boolean>;
    getCustomer(id: EntityId): Promise<Customer | null>;
    getCustomerLoyaltyBalance(customerId: EntityId): Promise<bigint | null>;
    getExpense(id: EntityId): Promise<Expense | null>;
    getInventoryReport(): Promise<Array<InventoryReportItem>>;
    getLowStockProducts(): Promise<Array<Product>>;
    getProduct(id: EntityId): Promise<Product | null>;
    getProfitLoss(): Promise<ProfitLoss>;
    getPurchaseSummary(): Promise<PurchaseSummary>;
    getSalesSummary(): Promise<SalesSummary>;
    getStaff(id: EntityId): Promise<Staff | null>;
    getSupplier(id: EntityId): Promise<Supplier | null>;
    getTransaction(id: EntityId): Promise<Transaction | null>;
    getTransactionsByDateRange(from: Timestamp, to: Timestamp): Promise<Array<Transaction>>;
    getTransactionsByType(txType: TransactionType): Promise<Array<Transaction>>;
    listCustomers(): Promise<Array<Customer>>;
    listExpenses(): Promise<Array<Expense>>;
    listPayrollRecords(staffId: EntityId): Promise<Array<PayrollRecord>>;
    listProducts(): Promise<Array<Product>>;
    listStaff(): Promise<Array<Staff>>;
    listStockAdjustments(): Promise<Array<StockAdjustment>>;
    listSuppliers(): Promise<Array<Supplier>>;
    listTransactions(): Promise<Array<Transaction>>;
    updateCustomer(args: UpdateCustomerArgs): Promise<boolean>;
    updateExpense(args: UpdateExpenseArgs): Promise<boolean>;
    updateProduct(args: UpdateProductArgs): Promise<boolean>;
    updateStaff(args: UpdateStaffArgs): Promise<boolean>;
    updateSupplier(args: UpdateSupplierArgs): Promise<boolean>;
    updateTransactionStatus(args: UpdateTransactionStatusArgs): Promise<boolean>;
}
