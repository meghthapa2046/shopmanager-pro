import { useState } from "react";
import {
  mockCustomers,
  mockExpenses,
  mockLoyaltyBalances,
  mockLoyaltyTransactions,
  mockPayroll,
  mockProducts,
  mockStaff,
  mockStockAdjustments,
  mockSuppliers,
  mockTransactions,
} from "../data/mock";
import type {
  Customer,
  Expense,
  LoyaltyBalance,
  LoyaltyTransaction,
  LoyaltyTransactionType,
  PayrollRecord,
  PayrollStatus,
  Product,
  Staff,
  StockAdjustment,
  Supplier,
  Transaction,
  UserRole,
} from "../types";

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

export function useStore() {
  const [currentRole, setCurrentRole] = useState<UserRole>("admin" as UserRole);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [transactions, setTransactions] =
    useState<Transaction[]>(mockTransactions);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [staff, setStaff] = useState<Staff[]>(mockStaff);
  const [stockAdjustments, setStockAdjustments] =
    useState<StockAdjustment[]>(mockStockAdjustments);
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [payroll, setPayroll] = useState<PayrollRecord[]>(mockPayroll);
  const [loyaltyBalances, setLoyaltyBalances] =
    useState<LoyaltyBalance[]>(mockLoyaltyBalances);
  const [loyaltyTransactions, setLoyaltyTransactions] = useState<
    LoyaltyTransaction[]
  >(mockLoyaltyTransactions);

  // Products
  const addProduct = (p: Omit<Product, "id" | "createdAt" | "updatedAt">) => {
    const now = new Date().toISOString().split("T")[0];
    setProducts((prev) => [
      ...prev,
      { ...p, id: generateId(), createdAt: now, updatedAt: now },
    ]);
  };
  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updates,
              updatedAt: new Date().toISOString().split("T")[0],
            }
          : p,
      ),
    );
  };
  const deleteProduct = (id: string) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));

  // Transactions
  const addTransaction = (t: Omit<Transaction, "id">) => {
    setTransactions((prev) => [{ ...t, id: generateId() }, ...prev]);
  };
  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    );
  };
  const deleteTransaction = (id: string) =>
    setTransactions((prev) => prev.filter((t) => t.id !== id));

  // Customers
  const addCustomer = (c: Omit<Customer, "id" | "createdAt">) => {
    setCustomers((prev) => [
      ...prev,
      {
        ...c,
        id: generateId(),
        createdAt: new Date().toISOString().split("T")[0],
      },
    ]);
  };
  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    );
  };
  const deleteCustomer = (id: string) =>
    setCustomers((prev) => prev.filter((c) => c.id !== id));

  // Suppliers
  const addSupplier = (s: Omit<Supplier, "id" | "createdAt">) => {
    setSuppliers((prev) => [
      ...prev,
      {
        ...s,
        id: generateId(),
        createdAt: new Date().toISOString().split("T")[0],
      },
    ]);
  };
  const updateSupplier = (id: string, updates: Partial<Supplier>) => {
    setSuppliers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    );
  };
  const deleteSupplier = (id: string) =>
    setSuppliers((prev) => prev.filter((s) => s.id !== id));

  // Staff
  const addStaff = (s: Omit<Staff, "id">) => {
    setStaff((prev) => [...prev, { ...s, id: generateId() }]);
  };
  const updateStaff = (id: string, updates: Partial<Staff>) => {
    setStaff((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    );
  };
  const deleteStaff = (id: string) =>
    setStaff((prev) => prev.filter((s) => s.id !== id));

  // Stock Adjustments
  const addStockAdjustment = (
    adj: Omit<StockAdjustment, "id" | "createdAt">,
  ) => {
    const now = new Date().toISOString().split("T")[0];
    setStockAdjustments((prev) => [
      { ...adj, id: generateId(), createdAt: now },
      ...prev,
    ]);
    updateProduct(adj.productId, { quantity: adj.newQty });
  };

  // Expenses
  const addExpense = (e: Omit<Expense, "id">) => {
    setExpenses((prev) => [...prev, { ...e, id: generateId() }]);
  };
  const updateExpense = (id: string, updates: Partial<Expense>) => {
    setExpenses((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    );
  };
  const deleteExpense = (id: string) =>
    setExpenses((prev) => prev.filter((e) => e.id !== id));

  // Payroll
  const addPayrollRecord = (r: Omit<PayrollRecord, "id">) => {
    setPayroll((prev) => [{ ...r, id: generateId() }, ...prev]);
  };
  const updatePayrollStatus = (id: string, status: PayrollStatus) => {
    const paidAt =
      status === "paid" ? new Date().toISOString().split("T")[0] : undefined;
    setPayroll((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status, ...(paidAt ? { paidAt } : {}) } : r,
      ),
    );
  };
  const deletePayrollRecord = (id: string) =>
    setPayroll((prev) => prev.filter((r) => r.id !== id));

  // Loyalty
  const addLoyaltyTransaction = (
    entry: Omit<LoyaltyTransaction, "id" | "createdAt">,
  ) => {
    const now = new Date().toISOString().split("T")[0];
    const txn: LoyaltyTransaction = {
      ...entry,
      id: generateId(),
      createdAt: now,
    };
    setLoyaltyTransactions((prev) => [txn, ...prev]);
    // Update customer balance
    setLoyaltyBalances((prev) =>
      prev.map((b) =>
        b.customerId === entry.customerId
          ? {
              ...b,
              currentBalance: b.currentBalance + entry.points,
              totalEarned:
                entry.points > 0 ? b.totalEarned + entry.points : b.totalEarned,
              totalRedeemed:
                entry.points < 0
                  ? b.totalRedeemed + Math.abs(entry.points)
                  : b.totalRedeemed,
            }
          : b,
      ),
    );
  };

  const adjustLoyaltyPoints = (
    customerId: string,
    customerName: string,
    points: number,
    type: LoyaltyTransactionType,
    description: string,
  ) => {
    const balance =
      (loyaltyBalances.find((b) => b.customerId === customerId)
        ?.currentBalance ?? 0) + points;
    addLoyaltyTransaction({
      customerId,
      customerName,
      type,
      points,
      balance,
      description,
      createdBy: "staff1",
    });
  };

  // Derived metrics
  const totalSales = transactions
    .filter((t) => t.type === "sale" && t.status === "completed")
    .reduce((sum, t) => sum + t.total, 0);
  const totalPurchases = transactions
    .filter((t) => t.type === "purchase" && t.status === "completed")
    .reduce((sum, t) => sum + t.total, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const profit = totalSales - totalPurchases - totalExpenses;
  const lowStockProducts = products.filter(
    (p) => p.quantity <= p.lowStockThreshold,
  );

  return {
    currentRole,
    setCurrentRole,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    suppliers,
    addSupplier,
    updateSupplier,
    deleteSupplier,
    staff,
    addStaff,
    updateStaff,
    deleteStaff,
    stockAdjustments,
    addStockAdjustment,
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
    payroll,
    addPayrollRecord,
    updatePayrollStatus,
    deletePayrollRecord,
    loyaltyBalances,
    loyaltyTransactions,
    addLoyaltyTransaction,
    adjustLoyaltyPoints,
    metrics: {
      totalSales,
      totalPurchases,
      profit,
      totalExpenses,
      totalProducts: products.length,
      lowStockCount: lowStockProducts.length,
      pendingOrders: transactions.filter((t) => t.status === "pending").length,
      totalCustomers: customers.length,
      totalSuppliers: suppliers.length,
    },
  };
}

export type StoreState = ReturnType<typeof useStore>;
