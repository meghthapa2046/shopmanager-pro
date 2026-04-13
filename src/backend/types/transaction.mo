import Common "common";

module {
  public type TransactionItem = {
    productId : Common.EntityId;
    productName : Text;
    quantity : Nat;
    unitPrice : Nat;
    total : Nat;
  };

  public type Transaction = {
    id : Common.EntityId;
    txType : Common.TransactionType;
    date : Common.Timestamp;
    customerId : ?Common.EntityId;
    supplierId : ?Common.EntityId;
    items : [TransactionItem];
    subtotal : Nat;
    discount : Nat;
    total : Nat;
    status : Common.TransactionStatus;
    notes : Text;
  };

  public type CreateTransactionArgs = {
    txType : Common.TransactionType;
    customerId : ?Common.EntityId;
    supplierId : ?Common.EntityId;
    items : [TransactionItem];
    subtotal : Nat;
    discount : Nat;
    total : Nat;
    status : Common.TransactionStatus;
    notes : Text;
  };

  public type UpdateTransactionStatusArgs = {
    id : Common.EntityId;
    status : Common.TransactionStatus;
  };

  public type SalesSummary = {
    totalSales : Nat;
    totalRevenue : Nat;
    totalDiscount : Nat;
    totalReturns : Nat;
  };

  public type PurchaseSummary = {
    totalPurchases : Nat;
    totalCost : Nat;
    totalDiscount : Nat;
    totalReturns : Nat;
  };

  public type ProfitLoss = {
    totalRevenue : Nat;
    totalCost : Nat;
    grossProfit : Int;
    totalExpenses : Nat;
    netProfit : Int;
  };
};
