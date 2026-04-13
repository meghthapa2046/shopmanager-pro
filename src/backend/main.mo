import List "mo:core/List";
import ProductT "types/product";
import TransactionT "types/transaction";
import PartyT "types/party";
import StaffT "types/staff";
import FinanceT "types/finance";
import PayrollLoyaltyT "types/staff-payroll-loyalty";
import ProductApi "mixins/product-api";
import TransactionApi "mixins/transaction-api";
import PartyApi "mixins/party-api";
import StaffApi "mixins/staff-api";
import FinanceApi "mixins/finance-api";
import StaffPayrollLoyaltyApi "mixins/staff-payroll-loyalty-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Products and stock
  let products = List.empty<ProductT.Product>();
  let stockAdjustments = List.empty<ProductT.StockAdjustment>();
  var nextProductId : Nat = 1;
  var nextAdjustmentId : Nat = 1;

  // Transactions
  let transactions = List.empty<TransactionT.Transaction>();
  var nextTransactionId : Nat = 1;

  // Customers and Suppliers
  let customers = List.empty<PartyT.Customer>();
  let suppliers = List.empty<PartyT.Supplier>();
  var nextCustomerId : Nat = 1;
  var nextSupplierId : Nat = 1;

  // Staff
  let staff = List.empty<StaffT.Staff>();
  var nextStaffId : Nat = 1;

  // Finance
  let expenses = List.empty<FinanceT.Expense>();
  var nextExpenseId : Nat = 1;

  // Payroll and Loyalty
  let payrollRecords = List.empty<PayrollLoyaltyT.PayrollRecord>();
  let loyaltyTransactions = List.empty<PayrollLoyaltyT.LoyaltyTransaction>();
  var nextPayrollId : Nat = 1;
  var nextLoyaltyTxId : Nat = 1;

  // Include domain mixins
  include ProductApi(products, stockAdjustments, nextProductId, nextAdjustmentId);
  include TransactionApi(transactions, nextTransactionId);
  include PartyApi(customers, suppliers, nextCustomerId, nextSupplierId);
  include StaffApi(staff, nextStaffId);
  include FinanceApi(expenses, transactions, nextExpenseId);
  include StaffPayrollLoyaltyApi(payrollRecords, loyaltyTransactions, customers, nextPayrollId, nextLoyaltyTxId);
};
